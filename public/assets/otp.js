/**
 * OTP Input Handler
 * Handles 6-digit OTP input with auto-focus and navigation
 */

function initOTPInput() {
  const inputs = document.querySelectorAll('.otp-input');
  
  if (inputs.length === 0) return;

  inputs.forEach((input, index) => {
    // Only allow numbers
    input.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^0-9]/g, '');
      
      // Auto-focus next input
      if (e.target.value && index < inputs.length - 1) {
        inputs[index + 1].focus();
      }
    });

    // Handle backspace
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !e.target.value && index > 0) {
        inputs[index - 1].focus();
      }
    });

    // Handle paste
    input.addEventListener('paste', (e) => {
      e.preventDefault();
      const pastedData = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, 6);
      
      pastedData.split('').forEach((char, i) => {
        if (inputs[index + i]) {
          inputs[index + i].value = char;
        }
      });
      
      // Focus last filled input or next empty
      const nextEmpty = Array.from(inputs).findIndex(inp => !inp.value);
      if (nextEmpty !== -1) {
        inputs[nextEmpty].focus();
      } else {
        inputs[inputs.length - 1].focus();
      }
    });

    // Prevent non-numeric input
    input.addEventListener('keypress', (e) => {
      if (!/[0-9]/.test(e.key)) {
        e.preventDefault();
      }
    });
  });

  // Focus first input on load
  inputs[0]?.focus();
}

/**
 * Get OTP value from all inputs
 */
function getOTPValue() {
  const inputs = document.querySelectorAll('.otp-input');
  return Array.from(inputs)
    .map(input => input.value)
    .join('');
}

/**
 * Clear OTP inputs
 */
function clearOTPInputs() {
  const inputs = document.querySelectorAll('.otp-input');
  inputs.forEach(input => {
    input.value = '';
  });
  inputs[0]?.focus();
}

/**
 * Set OTP inputs to a value
 */
function setOTPValue(value) {
  const inputs = document.querySelectorAll('.otp-input');
  const digits = value.toString().replace(/[^0-9]/g, '').slice(0, 6);
  
  inputs.forEach((input, index) => {
    input.value = digits[index] || '';
  });
}

