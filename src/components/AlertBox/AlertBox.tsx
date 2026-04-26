import type { AlertBoxProps } from "../../types";

/**
 * AlertBox — displays a styled notification banner.
 *
 * @example
 * // Basic alert with a close button
 * <AlertBox type="success" message="Saved!" onClose={() => setShow(false)} />
 *
 * // Alert with extra content via children
 * <AlertBox type="warning" message="Low stock">
 *   <p className="text-sm">Only 2 items left.</p>
 * </AlertBox>
 *
 * Note: omitting onClose hides the close button entirely.
 */
function AlertBox({ type, message, onClose, children }: AlertBoxProps) {
     const alertStyles = {
    success: 'bg-green-100 border-green-500 text-green-700',
    error: 'bg-red-100 border-red-500 text-red-700',
    warning: 'bg-yellow-100 border-yellow-500 text-yellow-700',
    info: 'bg-blue-100 border-blue-500 text-blue-700'
  }; 

    return(<div className={`p-4 border-l-4 ${alertStyles[type]}`}>
      <div className="flex justify-between items-center">
        <p>{message}</p>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-4 text-gray-500 hover:text-gray-700"
          >
            ×
          </button>
        )}
      </div>
      {children?children:""}
    </div>);
}

export default AlertBox;