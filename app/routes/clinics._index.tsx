import { redirect } from "@remix-run/node";

// The courses are listed on the home page.
export const loader = () => redirect("/#courses", 301);
