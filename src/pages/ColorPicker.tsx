import React, { useState, useCallback, useEffect } from 'react';
import { Copy, Palette, RefreshCw } from 'lucide-react';

interface ColorValues {
  hex: string;
  rgb: string;
  hsl: string;
  hsv: string;
}

const ColorPicker: React.FC = () => {
  const [color, setColor] = useState('#3b82f6');
  const [hexInput, setHexInput] = useState('#3B82F6');
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);

  // Debug effect to track color changes
  useEffect(() => {
    console.log('Color state updated to:', color);
    
    // Validate current color state
    if (!color || typeof color !== 'string' || !color.match(/^#[0-9a-f]{6}$/i)) {
      console.warn('Invalid color state detected:', color);
      // Reset to default if invalid
      if (color !== '#3b82f6') {
        setColor('#3b82f6');
        setHexInput('#3B82F6');
      }
    }
  }, [color]);

  const hexToRgb = (hex: string): { r: number; g: number; b: number } => {
    // Clean and validate the hex string
    let cleanHex = hex;
    if (!cleanHex) {
      console.warn('Empty hex string provided to hexToRgb');
      return { r: 0, g: 0, b: 0 };
    }
    
    // Remove # if present
    if (cleanHex.startsWith('#')) {
      cleanHex = cleanHex.slice(1);
    }
    
    // Ensure it's 6 characters
    if (cleanHex.length !== 6) {
      console.warn('Invalid hex length:', hex, 'cleaned:', cleanHex);
      return { r: 0, g: 0, b: 0 };
    }
    
    const result = /^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(cleanHex);
    if (!result) {
      console.warn('Hex parsing failed for:', hex);
      return { r: 0, g: 0, b: 0 };
    }
    
    const r = parseInt(result[1], 16);
    const g = parseInt(result[2], 16);
    const b = parseInt(result[3], 16);
    
    // Check for NaN values
    if (isNaN(r) || isNaN(g) || isNaN(b)) {
      console.warn('NaN values detected in RGB conversion:', { hex, r, g, b });
      return { r: 0, g: 0, b: 0 };
    }
    
    return { r, g, b };
  };

  const rgbToHex = (r: number, g: number, b: number): string => {
    // Validate inputs
    if (isNaN(r) || isNaN(g) || isNaN(b)) {
      console.warn('NaN values in rgbToHex:', { r, g, b });
      return '#000000';
    }
    
    // Clamp values to valid range
    r = Math.max(0, Math.min(255, Math.round(r)));
    g = Math.max(0, Math.min(255, Math.round(g)));
    b = Math.max(0, Math.min(255, Math.round(b)));
    
    return "#" + [r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    }).join("");
  };

  const parseRgba = (rgbaString: string): { r: number; g: number; b: number } | null => {
    const match = rgbaString.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)/);
    if (match) {
      const r = parseInt(match[1]);
      const g = parseInt(match[2]);
      const b = parseInt(match[3]);
      
      // Validate parsed values
      if (isNaN(r) || isNaN(g) || isNaN(b) || r < 0 || r > 255 || g < 0 || g > 255 || b < 0 || b > 255) {
        console.warn('Invalid RGB values parsed:', { r, g, b });
        return null;
      }
      
      return { r, g, b };
    }
    return null;
  };

  const rgbToHsl = (r: number, g: number, b: number): { h: number; s: number; l: number } => {
    // Validate inputs
    if (isNaN(r) || isNaN(g) || isNaN(b)) {
      console.warn('NaN values in rgbToHsl:', { r, g, b });
      return { h: 0, s: 0, l: 0 };
    }
    
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;

    if (max === min) {
      h = s = 0;
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
        default: h = 0;
      }
      h /= 6;
    }

    const result = {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    };
    
    // Final NaN check
    if (isNaN(result.h) || isNaN(result.s) || isNaN(result.l)) {
      console.warn('NaN in HSL result:', result, 'from RGB:', { r: r*255, g: g*255, b: b*255 });
      return { h: 0, s: 0, l: 0 };
    }
    
    return result;
  };

  const rgbToHsv = (r: number, g: number, b: number): { h: number; s: number; v: number } => {
    // Validate inputs
    if (isNaN(r) || isNaN(g) || isNaN(b)) {
      console.warn('NaN values in rgbToHsv:', { r, g, b });
      return { h: 0, s: 0, v: 0 };
    }
    
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const d = max - min;
    const s = max === 0 ? 0 : d / max;
    const v = max;

    let h = 0;
    if (d !== 0) {
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }

    const result = {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      v: Math.round(v * 100),
    };
    
    // Final NaN check
    if (isNaN(result.h) || isNaN(result.s) || isNaN(result.v)) {
      console.warn('NaN in HSV result:', result, 'from RGB:', { r: r*255, g: g*255, b: b*255 });
      return { h: 0, s: 0, v: 0 };
    }
    
    return result;
  };

  const getColorValues = useCallback((hex: string): ColorValues => {
    console.log('getColorValues called with:', hex);
    
    if (!hex || typeof hex !== 'string') {
      console.warn('Invalid hex value in getColorValues:', hex);
      const defaultHex = '#000000';
      const rgb = { r: 0, g: 0, b: 0 };
      const hsl = { h: 0, s: 0, l: 0 };
      const hsv = { h: 0, s: 0, v: 0 };
      
      return {
        hex: defaultHex,
        rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
        hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
        hsv: `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)`,
      };
    }
    
    const rgb = hexToRgb(hex);
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    const hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);

    // Final safety check - replace any NaN values
    const safeRgb = {
      r: isNaN(rgb.r) ? 0 : rgb.r,
      g: isNaN(rgb.g) ? 0 : rgb.g,
      b: isNaN(rgb.b) ? 0 : rgb.b
    };
    
    const safeHsl = {
      h: isNaN(hsl.h) ? 0 : hsl.h,
      s: isNaN(hsl.s) ? 0 : hsl.s,
      l: isNaN(hsl.l) ? 0 : hsl.l
    };
    
    const safeHsv = {
      h: isNaN(hsv.h) ? 0 : hsv.h,
      s: isNaN(hsv.s) ? 0 : hsv.s,
      v: isNaN(hsv.v) ? 0 : hsv.v
    };

    return {
      hex: hex.toUpperCase(),
      rgb: `rgb(${safeRgb.r}, ${safeRgb.g}, ${safeRgb.b})`,
      hsl: `hsl(${safeHsl.h}, ${safeHsl.s}%, ${safeHsl.l}%)`,
      hsv: `hsv(${safeHsv.h}, ${safeHsv.s}%, ${safeHsv.v}%)`,
    };
  }, []);

  // Ensure color is always valid before computing values
  const safeColor = color && typeof color === 'string' && color.match(/^#[0-9a-f]{6}$/i) ? color : '#3b82f6';
  const colorValues = getColorValues(safeColor);

  console.log('Current color state:', color);
  console.log('Safe color used:', safeColor);
  console.log('Color values computed:', colorValues);

  const copyToClipboard = async (text: string, format: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedFormat(format);
      setTimeout(() => setCopiedFormat(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const generateRandomColor = () => {
    const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    setColor(randomColor);
    setHexInput(randomColor.toUpperCase());
  };

  const handleColorChange = (newColor: string) => {
    console.log('Color changing from', color, 'to', newColor);
    
    // Handle different color formats
    let validColor = newColor;
    
    // Skip empty or invalid values immediately
    if (!newColor || typeof newColor !== 'string') {
      console.warn('Empty or invalid color input:', newColor);
      return;
    }
    
    // Special handling for transparent/uninitialized color
    if (newColor === 'rgba(0, 0, 0, 0)' || newColor === 'transparent') {
      console.log('Transparent color received, ignoring');
      return;
    }
    
    // If it's an RGBA/RGB value, convert it to hex
    if (newColor.startsWith('rgba(') || newColor.startsWith('rgb(')) {
      const rgbValues = parseRgba(newColor);
      if (rgbValues && !isNaN(rgbValues.r) && !isNaN(rgbValues.g) && !isNaN(rgbValues.b)) {
        validColor = rgbToHex(rgbValues.r, rgbValues.g, rgbValues.b);
        console.log('Converted RGBA/RGB to hex:', newColor, '->', validColor);
      } else {
        console.warn('Could not parse RGBA/RGB color or contains NaN:', newColor);
        return;
      }
    }
    
    // Ensure the color is in proper hex format
    if (validColor && !validColor.startsWith('#')) {
      validColor = '#' + validColor;
    }
    
    // Normalize to lowercase for processing, but keep original case for display
    const processColor = validColor.toLowerCase();
    
    // Validate hex format - accept both 3 and 6 character hex
    if (/^#[0-9a-f]{3}$/i.test(processColor)) {
      // Convert 3-char hex to 6-char
      const shortHex = processColor.slice(1);
      const expandedHex = '#' + shortHex.split('').map(char => char + char).join('');
      validColor = expandedHex;
      console.log('Expanded 3-char hex:', processColor, '->', validColor);
    } else if (!/^#[0-9a-f]{6}$/i.test(processColor)) {
      console.warn('Invalid color format:', newColor, 'processed as:', processColor);
      return;
    }
    
    // Double-check by converting to RGB and back to ensure no NaN
    const testRgb = hexToRgb(validColor);
    if (isNaN(testRgb.r) || isNaN(testRgb.g) || isNaN(testRgb.b)) {
      console.warn('Hex color produces NaN RGB values:', validColor, testRgb);
      return;
    }
    
    // Set the color (keep lowercase for internal state)
    const finalColor = validColor.toLowerCase();
    setColor(finalColor);
    setHexInput(finalColor.toUpperCase());
    console.log('Color successfully set to:', finalColor);
  };

  const handleHexInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setHexInput(value);
    
    // Validate hex color
    if (/^#[0-9A-F]{6}$/i.test(value)) {
      setColor(value);
    }
  };

  const validateAndSetHex = () => {
    if (/^#[0-9A-F]{6}$/i.test(hexInput)) {
      setColor(hexInput);
    } else {
      // Reset to current color if invalid
      setHexInput(color);
    }
  };

  // Calculate relative luminance for contrast ratio
  const getLuminance = (hex: string): number => {
    const rgb = hexToRgb(hex);
    const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const getContrastRatio = (color1: string, color2: string): number => {
    const lum1 = getLuminance(color1);
    const lum2 = getLuminance(color2);
    const brightest = Math.max(lum1, lum2);
    const darkest = Math.min(lum1, lum2);
    return (brightest + 0.05) / (darkest + 0.05);
  };

  const whiteContrast = getContrastRatio(safeColor, '#FFFFFF');
  const blackContrast = getContrastRatio(safeColor, '#000000');

  const generatePalette = (baseColor: string): string[] => {
    const rgb = hexToRgb(baseColor);
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    
    const palette: string[] = [];
    
    // Generate lighter and darker variations
    for (let i = 0; i < 5; i++) {
      const lightnessFactor = (i - 2) * 20; // -40, -20, 0, +20, +40
      const newL = Math.max(5, Math.min(95, hsl.l + lightnessFactor));
      const newRgb = hslToRgb(hsl.h, hsl.s, newL);
      const hex = `#${[newRgb.r, newRgb.g, newRgb.b]
        .map(x => x.toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase()}`;
      palette.push(hex);
    }
    return palette;
  };

  const hslToRgb = (h: number, s: number, l: number): { r: number; g: number; b: number } => {
    h /= 360;
    s /= 100;
    l /= 100;

    const hue2rgb = (p: number, q: number, t: number): number => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };

    let r, g, b;
    if (s === 0) {
      r = g = b = l;
    } else {
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1/3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1/3);
    }

    return {
      r: Math.round(r * 255),
      g: Math.round(g * 255),
      b: Math.round(b * 255),
    };
  };

  const palette = generatePalette(safeColor);

  return (
    <div className="color-picker-page">
      <div className="page-header">
        <Palette size={28} />
        <h1>Color Picker</h1>
        <p>Pick and explore colors with various format outputs</p>
      </div>

      <div className="color-picker-container">
        <div className="color-picker-section">
          <div className="color-preview" style={{ backgroundColor: safeColor }}>
            <input
              type="color"
              value={safeColor}
              onChange={(e) => {
                const value = e.target.value;
                console.log('Color input onChange:', value);
                if (value && value !== safeColor) {
                  handleColorChange(value);
                }
              }}
              onInput={(e) => {
                // Handle real-time color changes (including eyedropper)
                const value = e.currentTarget.value;
                console.log('Color input onInput:', value);
                if (value && value !== safeColor) {
                  handleColorChange(value);
                }
              }}
              className="color-input"
              title="Click to select a color or use eyedropper"
            />
          </div>
          
          <div className="hex-input-section">
            <label htmlFor="hex-input">Hex Color:</label>
            <input
              id="hex-input"
              type="text"
              value={hexInput}
              onChange={handleHexInputChange}
              onBlur={validateAndSetHex}
              onKeyPress={(e) => e.key === 'Enter' && validateAndSetHex()}
              className="hex-input-field"
              placeholder="#3B82F6"
              maxLength={7}
            />
          </div>

          <div className="direct-color-input-section">
            <label htmlFor="direct-color-input">Direct Color Picker:</label>
            <input
              id="direct-color-input"
              type="color"
              value={safeColor}
              onChange={(e) => {
                const value = e.target.value;
                console.log('Direct color input onChange:', value);
                if (value && value !== safeColor) {
                  handleColorChange(value);
                }
              }}
              onInput={(e) => {
                // Handle real-time color changes (including eyedropper)
                const value = e.currentTarget.value;
                console.log('Direct color input onInput:', value);
                if (value && value !== safeColor) {
                  handleColorChange(value);
                }
              }}
              className="direct-color-input"
              title="Direct color picker with eyedropper support"
            />
          </div>
          
          <button 
            onClick={generateRandomColor}
            className="random-button"
          >
            <RefreshCw size={16} />
            Random Color
          </button>
        </div>

        <div className="color-formats">
          <h3>Color Formats</h3>
          <div className="format-grid">
            {Object.entries(colorValues).map(([format, value]) => (
              <div key={format} className="format-item">
                <label>{format.toUpperCase()}</label>
                <div className="format-value">
                  <input
                    type="text"
                    value={value}
                    readOnly
                    className="format-input"
                  />
                  <button
                    onClick={() => copyToClipboard(value, format)}
                    className={`copy-button ${copiedFormat === format ? 'copied' : ''}`}
                  >
                    <Copy size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="contrast-section">
            <h4>Contrast Ratios</h4>
            <div className="contrast-grid">
              <div className="contrast-item">
                <div className="contrast-preview" style={{ backgroundColor: safeColor, color: 'white' }}>
                  Aa
                </div>
                <div className="contrast-info">
                  <span>vs White</span>
                  <span className={`contrast-ratio ${whiteContrast >= 4.5 ? 'good' : whiteContrast >= 3 ? 'okay' : 'poor'}`}>
                    {whiteContrast.toFixed(2)}:1
                  </span>
                </div>
              </div>
              
              <div className="contrast-item">
                <div className="contrast-preview" style={{ backgroundColor: safeColor, color: 'black' }}>
                  Aa
                </div>
                <div className="contrast-info">
                  <span>vs Black</span>
                  <span className={`contrast-ratio ${blackContrast >= 4.5 ? 'good' : blackContrast >= 3 ? 'okay' : 'poor'}`}>
                    {blackContrast.toFixed(2)}:1
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="color-palette">
          <h3>Color Palette</h3>
          <div className="palette-grid">
            {palette.map((paletteColor, index) => (
              <div
                key={index}
                className="palette-color"
                style={{ backgroundColor: paletteColor }}
                onClick={() => handleColorChange(paletteColor)}
                title={paletteColor}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColorPicker;
