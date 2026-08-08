let response: any = "42"

let numericLength :number = (response as string).length
console.log(numericLength);


// "as" is a Force full assertion

type Book = {
    name:string
}

let bookString = '{"name":"Who moved my cheese"}'
let bookObject = JSON.parse(bookString) as Book

console.log(bookObject);

//any

let value:any

value = "Chai"
value = [1,2,3]
value = 2.5
value.toUpperCase()



let newValue:unknown

newValue = "Chai"
newValue = [1,2,3]

if(newValue === "string")
{
    newValue.toUpperCase()
}


try {
    
} catch (error) {
    if(error instanceof Error)
    {
        console.log(error.message);
        
    }
    console.log("Error",error);
    
}


const data:unknown = "chai aur code"
const strData :string = data as string // force fully assertion


const inputElement = document.getElementById("username") as HTMLInputElement


//Never type

type Role = "admin" | "user" | "SuperAdmin"

function redirectBasedRole(role:Role):void
{
    if(role === "admin")
    {
        console.log("Redireting to admin dashboard");
     return    
    }

    if(role === "user")
    {
        console.log("Redirecting to User dashboard");
        return
    }
    role
}


