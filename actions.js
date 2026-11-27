"use server";
import { redirect } from "next/navigation";
import { clearCustomerSession } from "../../lib/security";
export async function logoutCustomer(){clearCustomerSession();redirect("/");}
