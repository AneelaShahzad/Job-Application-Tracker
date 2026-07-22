function Modal({ children }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white w-[90%] max-w-2xl rounded-2xl p-8 shadow-xl">
        {children}
      </div>
    </div>
  );
}

export default Modal;
