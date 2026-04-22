export async function GetPdf(){
try {
    const response=await fetch("http://localhost:3000/api/report/generate?vin=1HGCM82633A123456")
    console.log(response)
} catch (error) {
    console.log(error)
}
}