import { Suspense } from "react";
import CartClientSide from "./CartClientSide";
import Spinner from "@/components/Spinner";

export function generateMetadata(){
    return {
        title: "Home | Your Online Cart",
        description: "View and manage the items in your cart.",
        openGraph: {
            title: "Your Online Cart",
            description: "Easily view and manage your shopping cart items.",
        }
    }    
}

export default function Cart(){
    return(
        <Suspense fallback={<Spinner/>}>
            <CartClientSide/>
        </Suspense>
    )
}