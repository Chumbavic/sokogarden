import "bootstrap/dist/css/bootstrap.min.css";
import {useState} from "react";// for state management
import { useLocation } from "react-router-dom";
import axios from  "axios";


const Makepayment = () => {
    // extract the data received from the product using useLocation
    const{product} = useLocation().state || {};

    // hooks to hold phone number and message
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");


    // function to help submit transaction details
    const submit = async (e) => {
        e.preventDefault();

        // update the message from loading...
        setMessage("Please wait as we process!");

        // store the updated hooks in a variable
        const data = new FormData();
        data.append("phone", phone);
        data.append("amount", product.product_cost);

        // post the data to the api
        const response = await axios.post("https://kipruto.alwaysdata.net/api/mpesa_payment", data);

        //set the message to show the transaction status
        setMessage("Please complete payment on your phone");



    };



    return(
        <div className="row" style={{
                backgroundImage: "url('/images/payment2.jpg')",
                backgroundSize: 'cover',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                height: "80vh",
                width: '100%',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
            <div className="col-md-6 shadow" style={{
                background: 'rgba(0, 0, 0, 0.15)',
                border: '1px solid rgba(0, 0, 0, 0.03)', 
                borderRadius: '20px', 
                padding: '30px',
                marginBottom: '200px'
                }}>
                <h1 className="display-4"><b>LIPA NA MPESA</b></h1>
                <br/>
                <p className="fs-4">Product Name: {product.product_name}</p>
                <p className="fs-4">Product Cost: {product.product_cost}</p>


                {/* form */}
                <form 
                onSubmit={submit}>
                    {message} <br/>

                    {/* input fields */}
                    <input 
                        className="p-2"
                        type="text"
                        style={{height: '50px',borderRadius: "8px", background: 'rgba(255, 255, 255, 0.4)',border: 'none'}}
                        placeholder="Enter your phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />
                    <br/>
                    <br/>

                    {/* button */}
                    <button
                        className="btn btn-outline-dark mb-3 fs-5"
                        style={{height: "40px", width: '240px', border: '1px solid rgba(0, 0, 0, 0.13)'}}
                    >Make Payment</button>
                </form>
            </div>
            
        </div>
    );
};

export default Makepayment;