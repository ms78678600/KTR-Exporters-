import { Dialog, Transition } from '@headlessui/react';
import React, { Fragment } from 'react';

interface SimpleModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  message: string;
}

const SimpleModal: React.FC<SimpleModalProps> = ({ open, onClose, title, message }) => (
  <Transition appear show={open} as={Fragment}>
    <Dialog as="div" className="fixed inset-0 z-50 flex items-center justify-center" onClose={onClose}>
      <Transition.Child
        as={Fragment}
        enter="ease-out duration-200"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="ease-in duration-150"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      </Transition.Child>
      <Transition.Child
        as={Fragment}
        enter="ease-out duration-200"
        enterFrom="opacity-0 scale-95"
        enterTo="opacity-100 scale-100"
        leave="ease-in duration-150"
        leaveFrom="opacity-100 scale-100"
        leaveTo="opacity-0 scale-95"
      >
        <div className="relative bg-white rounded-lg shadow-lg p-6 min-w-[280px]">
          <Dialog.Title className="text-lg font-bold mb-2">{title || 'Notice'}</Dialog.Title>
          <p className="mb-4">{message}</p>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Okay
          </button>
        </div>
      </Transition.Child>
    </Dialog>
  </Transition>
);
export default SimpleModal;
