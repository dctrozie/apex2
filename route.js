import { NextResponse } from "next/server";
import { getAdminUser } from "../../../../lib/admin";
import { supabaseAdmin } from "../../../../lib/supabase-admin";
export async function GET(){
  if(!await getAdminUser())return NextResponse.json({error:"Unauthorized"},{status:401});
  const {data,error}=await supabaseAdmin().from("products").select("*").order("created_at",{ascending:false});
  if(error)return NextResponse.json({error:error.message},{status:500});
  return NextResponse.json({products:data});
}
export async function POST(req){
  if(!await getAdminUser())return NextResponse.json({error:"Unauthorized"},{status:401});
  try{
    const b=await req.json(),price=Number(b.price);
    if(!String(b.name||"").trim()||!Number.isFinite(price)||price<0||price>1000000)
      return NextResponse.json({error:"Enter a valid name and price."},{status:400});
    const row={name:String(b.name).trim().slice(0,120),description:String(b.description||"").slice(0,1000),category:String(b.category||"General").slice(0,60),price_cents:Math.round(price*100),emoji:String(b.emoji||"📦").slice(0,12),image_url:b.image_url?String(b.image_url).slice(0,1000):null};
    const {data,error}=await supabaseAdmin().from("products").insert(row).select("*").single();
    if(error)throw error;
    return NextResponse.json({product:data},{status:201});
  }catch(e){return NextResponse.json({error:e.message},{status:400})}
}
export async function DELETE(req){
  if(!await getAdminUser())return NextResponse.json({error:"Unauthorized"},{status:401});
  const {id}=await req.json();
  const {error}=await supabaseAdmin().from("products").delete().eq("id",id);
  if(error)return NextResponse.json({error:error.message},{status:400});
  return NextResponse.json({ok:true});
}
