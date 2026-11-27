'use client';
import {useLocalRecords} from '../evolution/local';
import {validRevenue,validExpense,validCategory,validGoal,type Revenue,type Expense,type Category,type Goal} from './model';
export const useRevenues=()=>useLocalRecords<Revenue>('financial_revenues',validRevenue);
export const useExpenses=()=>useLocalRecords<Expense>('financial_expenses',validExpense);
export const useCategories=()=>useLocalRecords<Category>('financial_categories',validCategory);
export const useGoals=()=>useLocalRecords<Goal>('financial_goals',validGoal);
export function useFinance(){const revenues=useRevenues(),expenses=useExpenses(),goals=useGoals();return {revenues:revenues.data,expenses:expenses.data,goals:goals.data,error:revenues.error||expenses.error||goals.error};}
