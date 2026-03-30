import { useEffect, useState} from "react";

//api , while loading page, runs the useeffect. which provides currency code and store in the data through setdata, which is return.

function useCurrencyInfo(currencyCode){
    const[data, setData]=useState({})
    useEffect(()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currencyCode}.json`)
        .then((res)=>res.json())
        .then((res)=>setData(res[currencyCode]))
        console.log(data);
    },[currencyCode])
    console.log(data);
    return data
}
export default useCurrencyInfo;