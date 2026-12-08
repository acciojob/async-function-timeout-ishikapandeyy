//your JS code here. If required.
let text=document.getElementById("text")
let btn=document.getElementById("btn")
let delay=document.getElementById("delay")
let output=document.getElementById("output")

function getData(){
	return new Promise((resolve)=>{
		setTimeout(()=>{
			resolve(text.value)
		},Number(delay.value));
	})
}

async function showData(){
	output.textContent=""
	let res=await getData()
	output.textContent=res
}

btn.addEventListener("click",(e)=>{
	e.preventDefault()
	showData()
})