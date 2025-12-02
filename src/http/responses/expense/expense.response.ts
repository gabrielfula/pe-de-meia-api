import { mockCategories } from "../../../helpers/category";

export class ExpenseListResponse {
     static serialize(data: any) {
          return data.map((item: any) => {
               const date = new Date(item.date);
               return {
                    id: item.idIncome ?? item.idExpense,
                    value: item.value,
                    description: item.description,
                    date: date.toLocaleDateString("pt-BR"), 
                    category: mockCategories[item.categoryId],
               };
          });
     }
}
