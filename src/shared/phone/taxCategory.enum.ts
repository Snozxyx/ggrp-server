import { langStringDefault } from "../lang/index";
export enum TaxCategory {
    Car = langStringDefault("phone.taxCategory.enum.a1e1ba9753fe51a4eecd7049dfc8134e") as any, // 🈶 "All machines"
    Business = langStringDefault("phone.taxCategory.enum.8927f41571767ec116888ebad5ffdf72") as any, // 🈶 "Business"
    Home = langStringDefault("phone.taxCategory.enum.a3175a6c272bd827013463be53c76d6f") as any, // 🈶 "House"
    Warehouse = langStringDefault("phone.taxCategory.enum.4a0fd2f9c521a2775a586932ad8adc83") as any, // 🈶 "Warehouse"
    //FamilyAtHome = 'Семейные дома',
    //FamilyCars = 'Семейные машины',
}