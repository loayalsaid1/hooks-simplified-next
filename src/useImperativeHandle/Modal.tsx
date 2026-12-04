import React, { useImperativeHandle, useRef } from 'react'

export interface ModalHandle {
	focusCloseButton: () => void;
	focusConfirmButton: () => void;
	focusDenyButton: () => void;
}

function Modal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }, ref: React.Ref<ModalHandle>) {
	const closeRef = useRef<HTMLButtonElement>(null);
	const confirmRef = useRef<HTMLButtonElement>(null);
	const denyRef = useRef<HTMLButtonElement>(null);

	useImperativeHandle(ref, () => {
		return {
			focusCloseButton: () => closeRef.current?.focus(),
			focusConfirmButton: () => confirmRef.current?.focus(),
			focusDenyButton: () => denyRef.current?.focus(),
		}
	}, []);

	if (!isOpen) return null;
	return (
		<div>
			<div className="header">
				<button ref={closeRef} onClick={onClose}>&times;</button>
				<h1>Title</h1>
			</div>
			<div className="body">
				<div>Do you confirm</div>
				<div className="buttons flex flex-wrap justify-center gap-2 mt-0.5 mb-8">
					<button ref={confirmRef}>Confirm</button>
					<button ref={denyRef}>Deny</button>
				</div>
			</div>
		</div>
	)
}

export default React.forwardRef(Modal);
