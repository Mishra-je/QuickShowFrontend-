import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { assets, dummyDateTimeData, dummyShowsData } from "../assets/assets";
import Loading from "../components/Loading";
import { ArrowRightIcon, ClockIcon } from "lucide-react";
import isoTimeFormat from "../lib/isoTimeFormat.js";
import BlurCircle from "../components/BlurCircle.jsx";
import toast from "react-hot-toast";

const SeatLayout = () => {
  const groupRows = [
    ["A", "B"],
    ["C", "D"],
    ["E", "F"],
    ["G", "H"],
    ["I", "J"],
  ];
  const { id, date } = useParams();
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedTime, setSelectedTime] = useState(null);
  const [show, setShow] = useState(null);

  const navigate = useNavigate();

  const getShow = (id) => {
    const show = dummyShowsData.find((show) => show._id === id);
    if (show) {
      setShow({
        movie: show,
        dateTime: dummyDateTimeData,
      });
    }
  };

  useEffect(() => {
    getShow(id);
  }, [id]);

  const handleSeatClick = (seatId) => {
    if (!selectedTime) {
      return toast("Please select time first");
    }

    if (!selectedSeats.includes(seatId) && selectedSeats.length > 4) {
      return toast("You can only select 5 seats");
    }

    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((seat) => seat !== seatId)
        : [...prev, seatId]
    );
  };
  const renderSeats = (row, count = 9) => {
    return (
      <div key={row} className="flex gap-2 mt-2 ">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {Array.from({ length: count }, (_, i) => {
            const seatId = `${row}${i + 1}`;
            return (
              <button
                key={seatId}
                onClick={() => handleSeatClick(seatId)}
                className={`h-8 w-8 rounded border border-primary/60 cursor-pointer ${
                  selectedSeats.includes(seatId) && "bg-primary text-white"
                }`}
              >
                {seatId}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return show ? (
    <div className="flex flex-col md:flex-row px-6 md:px-16 lg:px-32 xl:px-48 py-20 gap-10 text-white relative overflow-hidden">
      {/* Background Decoration */}
      <BlurCircle top="-150px" left="-150px" />
      <BlurCircle bottom="-150px" right="-150px" />

      {/* Timings Section */}
      <div className="w-full md:w-64 bg-black/40 backdrop-blur-xl border border-white/10 shadow-xl rounded-2xl py-8 h-max sticky top-28">
        <p className="text-xl font-semibold px-6">Available Timings</p>

        <div className="mt-6 space-y-2 px-2">
          {show.dateTime[date].map((item) => (
            <div
              key={item.time}
              onClick={() => setSelectedTime(item)}
              className={`flex items-center gap-3 px-6 py-3 w-max rounded-xl cursor-pointer transition-all shadow-sm
              ${
                selectedTime?.time === item.time
                  ? "bg-primary text-white shadow-primary/30"
                  : "hover:bg-white/10"
              }`}
            >
              <ClockIcon className="w-4 h-4" />
              <p className="text-sm font-medium">{isoTimeFormat(item.time)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative flex-1 flex flex-col items-center mt-16 md:mt-20 text-center">
        <h1 className="text-3xl font-bold mb-4 tracking-wide">
          Select Your Seat
        </h1>

        <div className="w-full flex flex-col items-center">
          <img
            src={assets.screenImage}
            className="w-72 opacity-90"
            alt="screen"
          />
          <p className="text-gray-400 text-sm mt-1 mb-8">SCREEN THIS SIDE</p>
        </div>

        {/* Seats Coming Soon */}
        <div className="flex flex-col items-center mt-10 text-xs text-gray-300">
          <div className="grid grid-cols-2 md:grid-cols-1 gap-8 md:gap-2 mb-6 ">
            {groupRows[0].map((row) => renderSeats(row))}
          </div>

          <div className="grid grid-cols-2 gap-11">
            {groupRows.slice(1).map((group, idx) => (
              <div key={idx}>{group.map((row) => renderSeats(row))}</div>
            ))}
          </div>
        </div>

        <button onClick={() =>navigate('/my-bookings') } className=" flex items-center gap-1 mt-20 px-10 py-3 text-sm bg-primary hover:bg-primary transition rounded-full font-medium cursor-pointer active:scale-95 ">Procedd to Checkout For testing purpose
        <ArrowRightIcon strokeWidth={3} className="w-4 h-4" /></button>
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default SeatLayout;
