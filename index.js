async function dataget() {
 try {
       let response= await fetch("https://fakestoreapi.com/products")
       if(!response.ok){
        throw new Error ("data not fetch")
       }
       let data= await response.json()
  
    printdata(data)
 } catch (error) {
    console.log(" not vallid")
 }
   
}

function printdata(data){
let table=document.createElement('table')
let thead=document.createElement('thead')
let tr=document.createElement('tr')
let headings=["id","title","price","descrption","category","image"]
headings.forEach(ele=>{
    let th=document.createElement('th')
th.innerText=ele
tr.appendChild(th)
thead.appendChild(tr)



})

let tbody=document.createElement('tbody')
data.forEach(obj=>{
    let tr=document.createElement('tr')
    for(let key in obj ){
        let td=document.createElement('td')
        if(key !=="rating"){
            if(key ==="image"){
                let img=document.createElement('img')
                img.src=obj[key]
                td.appendChild(img)
                tr.appendChild(td)

            }else{
                td.innerText=obj[key]
                tr.appendChild(td)
            }
        }

    }
    tbody.appendChild(tr)

})


thead.appendChild(tr)
table.append(thead,tbody)
document.body.appendChild(table)

}
dataget()

