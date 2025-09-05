
import mojitoImage from "@/assets/tiramisu.jpg";

const MojitoCard = () => {
  return (
    <div className="bg-[#E0A75E] rounded-lg shadow-lg overflow-hidden text-center p-6 flex flex-col items-center">
      <h3 className="text-2xl font-bold text-white mb-4">Mojito</h3>
      <div className="relative mb-4">
        <img src={mojitoImage} alt="Mojito" className="rounded-full w-32 h-32 object-cover" />
        <div className="absolute top-0 right-0 bg-red-600 text-white font-bold rounded-full w-12 h-12 flex items-center justify-center">
          199
        </div>
      </div>
    </div>
  );
};

export default MojitoCard;
