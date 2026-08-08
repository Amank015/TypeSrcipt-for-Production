
interface Todo{
    id:number,
    name:string,
    username:string,
    email:string
}

const fetchData = async ()=>
{
    try {
        const response = await fetch(
           "https://jsonplaceholder.typicode.com/users"
        )

        if(!response.ok)
        {
            throw new Error(`HTTP error ${response.status}`)
        }
        const data : Todo = await response.json()
    } catch (error:any) {
        
        if(error instanceof Error)
        {
            console.log(error.message);
            
        }
    }
}













