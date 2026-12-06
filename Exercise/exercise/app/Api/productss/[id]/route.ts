import { NextRequest, NextResponse } from "next/server";
interface ProductDetalPropse{
    params:{
        id:string
    }
}
export async function GET(request:NextRequest,{params}:ProductDetalPropse){
console.log("request",request)
    return NextResponse.json({
        massege:`hello teacher ${params.id}`,
        date:{
            id:Number(params.id),
            result:100* Number (params.id),
            product:`name ${params.id}`,
            description:`product of ${params.id} woter`
        }
    })
}