import { Hono } from 'hono'
import db from "../db/connect.js"

const pmh_routes = new Hono()

type PaymentHotel = {
    PaymentID?: number,
    Date: string,
    Amount: number,
    Method: string,
    Status: string
}

pmh_routes.get('/', (c) => {
    try{
        const results = db.prepare("SELECT * FROM PaymentHotel").all() as PaymentHotel[]
        if(!results){
            return c.json({
                message: "Empty PaymentHotel table"
            })
        }
        return c.json({
            message: "List of PaymentHotel",
            data: results
        })
    }catch(err : any){
        return c.json({
            message: "Error retrieving PaymentHotel",
            error: err.message
        })
    }
})

pmh_routes.get('/:id', (c) => {
    try{
        const id = c.req.param("id")
        const results = db.prepare("SELECT * FROM PaymentHotel WHERE PaymentID = ?").get(id) as PaymentHotel | undefined
        if(!results){
            return c.json({
                message: `PaymentHotel id: ${id} not found`
            })
        }
        return c.json({
            message: `PaymentHotel id: ${id}`,
            data: results
        })
    }catch(err : any){
        return c.json({
            message: "Error retrieving PaymentHotel",
            error: err.message
        })
    }
})

pmh_routes.post("/", async (c) => {
    try{
        const { Date: paymentDate = new Date().toISOString().split('T')[0], 
            Amount, Method, Status = "pending" } = await c.req.json<PaymentHotel>()
            if(!Amount || !Method){
                return c.json({
                    message: "Amount and Method are required"
                })
            }

        const results = db.prepare("INSERT INTO PaymentHotel (Date, Amount, Method, Status) VALUES (?, ?, ?, ?)")
            .run(paymentDate, Amount, Method, Status)
            return c.json({
            message: "Create new PaymentHotel successfully",
            data:{
                id: results.lastInsertRowid,
                Date: paymentDate,
                Amount,
                Method,
                Status
            }
        })
    }catch(err : any){
        return c.json({
            message: "Error creating PaymentHotel",
            error: err.message
        })
    }
})

pmh_routes.put('/:id', async (c) => {
    try{
        const id = c.req.param("id")
        const { Date: paymentDate = new Date().toISOString().split('T')[0], 
            Amount, Method, Status = "pending" } = await c.req.json<PaymentHotel>()
            if(!Amount || !Method){
                return c.json({
                    message: "Amount and Method are required"
                })
            }
            const results = db.prepare("UPDATE PaymentHotel SET Date = ?, Amount = ?, Method = ?, Status = ? WHERE PaymentID = ?")
                .run(paymentDate, Amount, Method, Status, id)
                return c.json({
                message: `Update PaymentHotel id: ${id} successfully`,
                data:{
                    id,
                    Date: paymentDate,
                    Amount,
                    Method,
                    Status
                }
            })
    }catch(err : any){
        return c.json({
            message: "Error updating PaymentHotel",
            error: err.message
        })
    }
})

pmh_routes.delete('/:id', (c) => {
    try{
        const id = c.req.param('id')
        const results = db.prepare("DELETE FROM PaymentHotel WHERE PaymentID = ?").run(id)
        return c.json({
            message: `Delete PaymentHotel id: ${id} successfully`
        })
    }catch(err : any){
        return c.json({
            message: "Error deleting PaymentHotel",
            error: err.message
        })
    }
})

export default pmh_routes
