import React from 'react';
import { Button, Select, Checkbox, Input, Slider } from 'antd';

const { TextArea } = Input;

const BottomTextSettings = ({ 
  state, 
  setState, 
  colorMap, 
  openColorPicker, 
  addSpacesToText,
  updatePreview
}) => {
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
    const min = target.includes('offset') ? -300 : 1;
    const max = target.includes('offset') ? 300 : 100;
    const step = 1;
    
    let newValue = currentValue;
    if (direction === '+') {
      newValue = Math.min(max, currentValue + step);
    } else {
      newValue = Math.max(min, currentValue - step);
    }
    
    handleStateChange(target, newValue);
  };

  // 处理添加空格
  const handleAddSpaces = (target) => {
    const currentText = state[target];
    const newText = addSpacesToText(currentText);
    handleStateChange(target, newText);
  };

  return (
    <div className="section">
      <h3 className="section-title">底部文字</h3>
      <div className="textarea-controls">
        <Button 
          className="add-space-btn" 
          id="bottom-text-space-btn"
          onClick={() => handleAddSpaces('bottomText')}
        >
          一键添加空格（包括换行符）
        </Button>
      </div>
      <TextArea 
        id="bottom-text" 
        value={state.bottomText}
        onChange={(e) => handleStateChange('bottomText', e.target.value)}
        rows={4}
      />
      <div className="settings-group">
        <div className="setting-item">
          <label>字体大小:</label>
          <div className="slider-control-group">
            <Button 
              className="slider-btn" 
              onClick={() => handleSliderBtnClick('bottomFontSize', '-')}
            >
              -
            </Button>
            <Slider
              id="bottom-font-size"
              min={1}
              max={100}
              value={state.bottomFontSize}
              onChange={(value) => handleStateChange('bottomFontSize', value)}
              style={{ flex: 1, margin: '0 10px' }}
            />
            <Button 
              className="slider-btn" 
              onClick={() => handleSliderBtnClick('bottomFontSize', '+')}
            >
              +
            </Button>
            <span id="bottom-font-size-value" className="slider-value">{state.bottomFontSize}</span>
          </div>
        </div>
        <div className="setting-item">
          <label>颜色:</label>
          <Select 
            id="bottom-color" 
            value={state.bottomColor}
            onChange={(value) => handleStateChange('bottomColor', value)}
            style={{ width: '100px' }}
          >
            {Object.keys(colorMap).map(color => (
              <Select.Option key={color} value={color}>{color}</Select.Option>
            ))}
            <Select.Option value="自定义">自定义</Select.Option>
          </Select>
          <Button id="bottom-custom-color" onClick={() => openColorPicker('bottom')}>
            自定
          </Button>
        </div>
        <div className="setting-item">
          <label>类型:</label>
          <Select 
            id="bottom-font-family" 
            value={state.bottomFontFamily}
            onChange={(value) => handleStateChange('bottomFontFamily', value)}
            style={{ width: '150px' }}
          >
            <Select.Option value="HGPMinchoB">汉字/假名/数字</Select.Option>
            <Select.Option value="Monotype Corsiva">字母</Select.Option>
          </Select>
        </div>
        <div className="setting-item">
          <Checkbox 
            id="bottom-visible" 
            checked={state.bottomVisible}
            onChange={(e) => handleStateChange('bottomVisible', e.target.checked)}
          >
            显示
          </Checkbox>
        </div>
        <div className="setting-item">
          <Checkbox 
            id="bottom-bold" 
            checked={state.bottomBold}
            onChange={(e) => handleStateChange('bottomBold', e.target.checked)}
          >
            加粗(明朝体不可用)
          </Checkbox>
        </div>
        <div className="setting-item">
          <label>对齐:</label>
          <Select 
            id="bottom-align" 
            value={state.bottomAlign}
            onChange={(value) => handleStateChange('bottomAlign', value)}
            style={{ width: '100px' }}
          >
            <Select.Option value="left">左对齐</Select.Option>
            <Select.Option value="center">居中</Select.Option>
            <Select.Option value="right">右对齐</Select.Option>
          </Select>
        </div>
      </div>
      {/* 底部副文本 */}
      <div className="sub-section">
        <h4 className="sub-section-title">底部副文本</h4>
        <div className="textarea-controls">
          <Button 
            className="add-space-btn" 
            id="bottom-sub-text-space-btn"
            onClick={() => handleAddSpaces('bottomSubText')}
          >
            一键添加空格（包括换行符）
          </Button>
        </div>
        <TextArea 
          className="editable sub-text" 
          id="bottom-sub-text" 
          value={state.bottomSubText}
          onChange={(e) => handleStateChange('bottomSubText', e.target.value)}
          rows={2}
        />
        <div className="settings-group">
          <div className="setting-item">
            <Checkbox 
              id="bottom-sub-visible" 
              checked={state.bottomSubVisible}
              onChange={(e) => handleStateChange('bottomSubVisible', e.target.checked)}
            >
              显示
            </Checkbox>
          </div>
          <div className="setting-item">
            <label>字体大小:</label>
            <div className="slider-control-group">
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('bottomSubFontSize', '-')}
              >
                -
              </Button>
              <Slider
                  id="bottom-sub-font-size"
                  min={1}
                  max={100}
                  value={state.bottomSubFontSize}
                  onChange={(value) => handleStateChange('bottomSubFontSize', value)}
                  style={{ flex: 1, margin: '0 10px' }}
                />
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('bottomSubFontSize', '+')}
              >
                +
              </Button>
              <span id="bottom-sub-font-size-value" className="slider-value">{state.bottomSubFontSize}</span>
            </div>
          </div>
          <div className="setting-item">
            <label>颜色:</label>
            <Select 
              id="bottom-sub-color" 
              value={state.bottomSubColor}
              onChange={(value) => handleStateChange('bottomSubColor', value)}
              style={{ width: '100px' }}
            >
              {Object.keys(colorMap).map(color => (
                <Select.Option key={color} value={color}>{color}</Select.Option>
              ))}
              <Select.Option value="自定义">自定义</Select.Option>
            </Select>
            <Button className="sub-custom-color" data-target="bottom-sub" onClick={() => openColorPicker('bottom-sub')}>
              自定
            </Button>
          </div>
          <div className="setting-item">
            <label>类型:</label>
            <Select 
              id="bottom-sub-font-family" 
              value={state.bottomSubFontFamily}
              onChange={(value) => handleStateChange('bottomSubFontFamily', value)}
              style={{ width: '150px' }}
            >
              <Select.Option value="HGPMinchoB">汉字/假名/数字</Select.Option>
              <Select.Option value="Monotype Corsiva">字母</Select.Option>
            </Select>
          </div>
        </div>
        <div className="offset-group">
          <div className="setting-item">
            <label>上下偏移:</label>
            <div className="slider-control-group">
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('bottomSubOffsetY', '-')}
              >
                -
              </Button>
              <Slider
                  id="bottom-sub-offset-y"
                  min={-300}
                  max={300}
                  value={state.bottomSubOffsetY}
                  onChange={(value) => handleStateChange('bottomSubOffsetY', value)}
                  style={{ flex: 1, margin: '0 10px' }}
                />
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('bottomSubOffsetY', '+')}
              >
                +
              </Button>
              <span id="bottom-sub-offset-y-value" className="slider-value">{state.bottomSubOffsetY}</span>
            </div>
          </div>
          <div className="setting-item">
            <label>左右偏移:</label>
            <div className="slider-control-group">
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('bottomSubOffsetX', '-')}
              >
                -
              </Button>
              <Slider
                  id="bottom-sub-offset-x"
                  min={-300}
                  max={300}
                  value={state.bottomSubOffsetX}
                  onChange={(value) => handleStateChange('bottomSubOffsetX', value)}
                  style={{ flex: 1, margin: '0 10px' }}
                />
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('bottomSubOffsetX', '+')}
              >
                +
              </Button>
              <span id="bottom-sub-offset-x-value" className="slider-value">{state.bottomSubOffsetX}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BottomTextSettings;