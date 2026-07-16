import {test,expect} from "@playwright/test";
import {ManagePaymentLogic} from "../../businessLogic/ManagePaymentLogic";

test("ManagePaymentTest",async({page})=>{
    const managePaymentLogic=new ManagePaymentLogic(page);
    await managePaymentLogic.managePaymentIcon();
}); 