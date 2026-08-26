import notfound from "../assets/Notfound.png";

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center p-4 py-12 sm:py-20 w-full">
            <img src={notfound} alt="Page Not Found" className="max-w-full h-auto w-auto max-w-[600px] object-contain" />
        </div>
    );
};

export default NotFound;