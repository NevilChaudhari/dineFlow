// const LoadingAnimation = () => {
//     return (
//         <div className="flex items-center justify-center">
//             <div className="w-7 h-7 border-4 border-gray-300 border-t-[#D66A2C] rounded-full animate-spin"></div>
//         </div>
//     );
// };
const LoadingAnimation = () => {
    return (
        <div className="flex items-center justify-center gap-2">
            <span className="w-2 h-2 bg-[#D66A2C] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
            <span className="w-2 h-2 bg-[#D66A2C] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
            <span className="w-2 h-2 bg-[#D66A2C] rounded-full animate-bounce"></span>
        </div>
    );
};

export default LoadingAnimation;