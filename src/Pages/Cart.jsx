import { useContext } from "react";
import { cartContext } from "../Context/CartProvider";
import { MdDelete } from "react-icons/md";
import { NavLink } from "react-router-dom";

function Cart() {
  const { state, dispatch } = useContext(cartContext);
  return (
    <div>
      <div>
        {state.cartItems.length > 0 ? (
          <div className="flex  justify-center ">
            <div>
              {state.cartItems.map((Item) => {
                return (
                  <div
                    key={Item.id}
                    className="flex rounded  my-10 shadow-md shadow-slate-500 gap-x-10   m-auto  w-[95%]  "
                  >
                    <div>
                      <img className="h-28" src={Item.image} alt="" />
                    </div>

                    <div className="flex">
                      <div className="mt-5  w-[450px] ">
                        <p className="text-2xl">{Item.name}</p>

                        <p>Rs.{Item.caloriesPerServing}</p>
                      </div>
                      <div className="mt-5 space-x-3 w-28 ">
                        <button
                          onClick={() => {
                            dispatch({
                              type: "Increment",
                              payload: { id: Item.id },
                            });
                          }}
                          className="bg-slate-300 w-8 h-8 text-white rounded-xl"
                        >
                          +
                        </button>
                        <span className="text-lg">{Item.qty}</span>
                        <button
                          onClick={() => {
                            dispatch({
                              type: "Decrement",
                              payload: { id: Item.id },
                            });
                          }}
                          className="bg-slate-300 w-8 h-8 text-white rounded-xl"
                        >
                          -
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="w-72 h-64 border-2 flex flex-col justify-center pl-5  space-y-4 border-red-600  mt-24 ml-20   ">
              <h1>Order Summary</h1>
              <p>Total:</p>
              <button className="w-64  p-3 bg-orange-600  text-white">
                {" "}
                <NavLink to="/payment">
                  Procced To CheckOut

                </NavLink>
                
              </button>
            </div>
          </div>
        ) : (
          <div>Empty Cart Shop Now</div>
        )}
      </div>
    </div>
  );
}
export default Cart;