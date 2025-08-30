import { useEffect } from 'react';
import { forwardRef, useImperativeHandle, useRef } from 'react';
import { createPortal } from 'react-dom';

const Modal =function Modal({ children , modal}) {
  const dialog = useRef();

  useEffect(()=>{
    if(modal){
      dialog.current.showModal();
    }
    else{
      dialog.current.close();
    }
  },[modal])

  return createPortal(
    <dialog className="modal" ref={dialog}>
      {children}
    </dialog>,
    document.getElementById('modal')
  );
};

export default Modal;
