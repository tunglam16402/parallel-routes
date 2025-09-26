import Form from "@/component/Form"
import { pause } from "@/lib/utils"

export default async function Analytics() {
        await pause(3000)
    
    console.log("Form load")
    return (
       <Form/>
    )
}