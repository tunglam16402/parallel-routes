import { pause } from "@/lib/utils"

export default async function DefaultAnalytics() {
    await pause(3000)
    console.log("default form load")

    return (
        <section className="h-96 w-96 border-2 rounded-lg p-4 bg-red-700">
            <h2 className="text-xl">Default Form loaded</h2>
        </section>
    )
}