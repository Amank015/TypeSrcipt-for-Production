import axios from "axios"
import type { AxiosResponse } from "axios"

interface Todo{
    id:number,
    name:string,
    username:string,
    email:string
}

const fetchData = async () =>
{
    try {
        const response : AxiosResponse<Todo> = await axios.get("https://jsonplaceholder.typicode.com/users")
        console.log("Todo",response.data);
        
    } catch (error:any) {
        if(axios.isAxiosError(error))
        {
            console.log(error.message);
            
            if(error.response)
            {
                console.log(error.response.status);
                
            }
        }
        
    }
}




































