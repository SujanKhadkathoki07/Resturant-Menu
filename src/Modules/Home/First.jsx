import oneBg from "../../assets/oneBg.png";
import momoOne from "../../assets/momoOne.png";
import circle from "../../assets/circle.png";
import Button from "../../Components/Button";
function First() {
  return (
    <div className="flex justify-around">
      <div className="">
        <p>Restaurant </p>
        <h1 className="text-4xl  font-bold leading-[62px]">
          The
          <span
            style={{
              backgroundImage: `url(${oneBg})`,
              backgroundSize: "120px",
            }}
            className=" inline-block h-10  text-center
             text-3xl text-white bg-center bg-contain bg-no-repeat w-32  "
          >
            #One
          </span><br />
          Momo <span className="text-orange-600">Restaurant</span>
        </h1>
        <p>More than 20+ varieties of Momo available for You </p><br />

        <Button title="Explore Food  Menu" />

      </div>

      <div className=" w-96 h-96 overflow-hidden relative flex justify-end left-40 ">
        <img src={momoOne} alt="" className="h-36 absolute z-30 top-16 right-16" />
        <img src={circle} alt="" className="h-96 absolute -top-9 " />
      </div>
    </div>
  );
}
export default First;

