
from datetime import date
from typing import Literal
from pydantic import BaseModel, Field


# Expense Schema
class ExpenseCreate(BaseModel):
    title: str = Field(min_length=1, max_length=100)
    amount: float = Field(gt=0)
    category: str
    transaction_type: Literal["income", "expense"] = "expense"
    transaction_date: date = Field(default_factory=date.today)
    payment_method: str | None = None


# User Registration Schema
class UserCreate(BaseModel):
    username: str = Field(min_length=3, max_length=50)
    email: str
    password: str = Field(min_length=8)


# User Login Schema
class UserLogin(BaseModel):
    username: str
    password: str
