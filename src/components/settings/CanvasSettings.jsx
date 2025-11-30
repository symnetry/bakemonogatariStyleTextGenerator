import React from 'react';
import { Button, Input, Slider } from 'antd';

const CanvasSettings = ({ state, setState, updatePreview }) => {
  // 处理状态更新
  const handleStateChange = (key, value) => {
    setState(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // 处理滑块按钮点击
  const handleSliderBtnClick = (target, direction) => {
    const currentValue = state[target];
    const min = target.includes('scale') ? 10 : 1;
    const max = target.includes('scale') ? 200 : 4000;
    const step = 1;
    
    let newValue = currentValue;
    if (direction === '+') {
      newValue = Math.min(max, currentValue + step);
    } else {
      newValue = Math.max(min, currentValue - step);
    }
    
    handleStateChange(target, newValue);
  };

  return (
    <div className="section">
      <h3 className="section-title">画布分辨率设置</h3>
      <div className="settings-group">
        <div className="setting-item">
          <label>宽度 (px):</label>
          <Input 
            type="number" 
            id="canvas-width" 
            min="100" 
            max="4000" 
            value={state.canvasWidth}
            onChange={(e) => handleStateChange('canvasWidth', parseInt(e.target.value) || 1600)}
            style={{ width: '100px' }}
          />
        </div>
        <div className="setting-item">
          <label>高度 (px):</label>
          <Input 
            type="number" 
            id="canvas-height" 
            min="100" 
            max="4000" 
            value={state.canvasHeight}
            onChange={(e) => handleStateChange('canvasHeight', parseInt(e.target.value) || 900)}
            style={{ width: '100px' }}
          />
        </div>
      </div>
      <div className="settings-group">
        <div className="setting-item">
          <label>缩放比例:</label>
          <div className="slider-control-group">
            <Button 
              className="slider-btn" 
              onClick={() => handleSliderBtnClick('canvasScale', '-')}
            >
              -
            </Button>
            <Slider
              id="canvas-scale"
              min={10}
              max={200}
              value={state.canvasScale}
              onChange={(value) => handleStateChange('canvasScale', value)}
              style={{ flex: 1, margin: '0 10px' }}
            />
            <Button 
              className="slider-btn" 
              onClick={() => handleSliderBtnClick('canvasScale', '+')}
            >
              +
            </Button>
            <span id="canvas-scale-value" className="slider-value">{state.canvasScale}%</span>
          </div>
        </div>
      </div>
      <Button id="reset-canvas" onClick={() => {
        handleStateChange('canvasWidth', 1600);
        handleStateChange('canvasHeight', 900);
      }}>
        重置画布尺寸到缺省设置<br />（不重置文字）
      </Button>
    </div>
  );
};

export default CanvasSettings;