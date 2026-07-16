import { Worker } from "bullmq";
import { redis } from "../config/redis";
import { sendEmailJob } from "./jobs/email.job";
console.log("OK");

const worker=new Worker("email",async(job)=>{

    if(job.name==="sendEmail"){
        await sendEmailJob(job.data)
    }
},{connection:redis as any

})