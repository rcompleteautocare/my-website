import { liveServer, skipPreview } from "@/lib/production-server";
import { auth } from "@/auth"; import { getPrisma } from "@/lib/prisma";
export async function GET(_:Request,{params}:{params:Promise<{id:string}>}){
  if (!liveServer()) return skipPreview();
  if(!await auth())return Response.json({error:"Unauthorized"},{status:401});const {id}=await params;const customer=await getPrisma().customer.findUnique({where:{id},include:{vehicles:true,repairOrders:{orderBy:{createdAt:"desc"}},estimates:{orderBy:{createdAt:"desc"}},calls:{orderBy:{occurredAt:"desc"},take:50},emails:{orderBy:{sentAt:"desc"},take:50},appointments:{orderBy:{startsAt:"desc"}},usedCarPurchases:{orderBy:{purchasedAt:"desc"}},customerNotes:{orderBy:{createdAt:"desc"}}}});return customer?Response.json(customer):Response.json({error:"Customer not found"},{status:404});}
