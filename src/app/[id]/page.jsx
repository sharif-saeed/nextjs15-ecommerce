import ProductDetailView from "./productDetailView"
import { Suspense } from "react"
import Spinner from "@/components/Spinner"

export async function generateMetadata({params}){

    let {id} = await params
    let res = await fetch(`https://fakestoreapi.com/products/${id}`)
    let product = await res.json()

    return {
        title: product.title,
        description: product.description,
        openGraph:{
            title: product.title,
            description: product.description,  
        }
    }
}

export default async function ProductDetail({params}){

    let {id} = await params
    return(
        <Suspense fallback={<Spinner/>}>
            <ProductDetailView id={id}/>
        </Suspense>
    )
}