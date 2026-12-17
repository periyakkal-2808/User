import { useEffect,useState } from 'react' 
import axios from 'axios'
const OrderTracking = () => { 
   const [orders,setOrders]=useState([])
   const [search,setSearch]=useState("") 
   useEffect(() => { axios.get("http://localhost:5000/") 
    .then((res) => { setOrders(res.data)}) }, []) 
    console.log(orders) 
    const filteredValue=orders.filter((item)=>{item.orderId.toString().includes(search)}) 
    return ( 
    <> 
    <input onChange={(e)=> setSearch(e.target.value)}/> {search} {filteredValue.map((i)=>{
      return( 
        <> 
          <p>{i.orderStatus}</p> 
        </> 
      ) 
      }) } 
    </> 
    ) 
}
export default OrderTracking; 