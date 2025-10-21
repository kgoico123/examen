export class Product{
    idProduct?: number;
    name: string;
    description: string;
    presentation: string; 
    unitPrice: number;
    stock: number;
    expired: string;
    category?: import('./category').Category;
    family?: import('./family').Family;
    laboratory?: import('./laboratory').Laboratory;
}