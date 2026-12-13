
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from dependencies import get_current_user
import models
from schemas import ExpenseCreate
from database import get_db
from sqlalchemy import func
from datetime import date
router = APIRouter(
    prefix="/expenses",
    tags=["Expenses"]
)


# ADD INCOME OR EXPENSE
@router.post("/")
def add_expense(
    expense: ExpenseCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    new_expense = models.Expense(
        title=expense.title,
        amount=expense.amount,
        category=expense.category,
        transaction_type=expense.transaction_type,
        transaction_date=expense.transaction_date,
        payment_method=expense.payment_method,
        user_id=current_user.id
    )

    db.add(new_expense)
    db.commit()
    db.refresh(new_expense)

    return {
        "message": "Transaction added successfully",
        "id": new_expense.id
    }


# GET ALL TRANSACTIONS
@router.get("/")
def get_expenses(
    category: str = None,
    min_amount: float = None,
    max_amount: float = None,
    transaction_type: str = None,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    query = db.query(models.Expense).filter(
        models.Expense.user_id == current_user.id
    )

    if category:
        query = query.filter(
            models.Expense.category == category
        )

    if min_amount is not None:
        query = query.filter(
            models.Expense.amount >= min_amount
        )

    if max_amount is not None:
        query = query.filter(
            models.Expense.amount <= max_amount
        )

    if transaction_type:
        if transaction_type not in ["income", "expense"]:
            raise HTTPException(
                status_code=400,
                detail="Invalid transaction type"
            )

        query = query.filter(
            models.Expense.transaction_type == transaction_type
        )

    expenses = query.all()

    return [
        {
            "id": item.id,
            "title": item.title,
            "amount": item.amount,
            "category": item.category,
            "transaction_type": item.transaction_type,
            "transaction_date": item.transaction_date,
            "payment_method": item.payment_method
        }
        for item in expenses
    ]


# UPDATE TRANSACTION
@router.put("/{expense_id}")
def update_expense(
    expense_id: int,
    updated_data: ExpenseCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    expense = db.query(models.Expense).filter(
        models.Expense.id == expense_id,
        models.Expense.user_id == current_user.id
    ).first()

    if expense is None:
        raise HTTPException(
            status_code=404,
            detail="Transaction not found"
        )

    expense.title = updated_data.title
    expense.amount = updated_data.amount
    expense.category = updated_data.category
    expense.transaction_type = updated_data.transaction_type
    expense.transaction_date = updated_data.transaction_date
    expense.payment_method = updated_data.payment_method
    db.commit()
    db.refresh(expense)

    return {"message": "Transaction updated successfully"}


# DELETE TRANSACTION
@router.delete("/{expense_id}")
def delete_expense(
    expense_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    expense = db.query(models.Expense).filter(
        models.Expense.id == expense_id,
        models.Expense.user_id == current_user.id
    ).first()

    if expense is None:
        raise HTTPException(
            status_code=404,
            detail="Transaction not found"
        )

    db.delete(expense)
    db.commit()

    return {"message": "Transaction deleted successfully"}


@router.get("/summary")
def monthly_summary(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    today = date.today()

    income = db.query(
        func.sum(models.Expense.amount)
    ).filter(
        models.Expense.user_id == current_user.id,
        models.Expense.transaction_type == "income",
        func.strftime("%Y-%m", models.Expense.transaction_date)
        == today.strftime("%Y-%m")
    ).scalar() or 0

    expense = db.query(
        func.sum(models.Expense.amount)
    ).filter(
        models.Expense.user_id == current_user.id,
        models.Expense.transaction_type == "expense",
        func.strftime("%Y-%m", models.Expense.transaction_date)
        == today.strftime("%Y-%m")
    ).scalar() or 0

    balance = income - expense

    return {
        "month": today.strftime("%B %Y"),
        "total_income": income,
        "total_expense": expense,
        "balance": balance
    }