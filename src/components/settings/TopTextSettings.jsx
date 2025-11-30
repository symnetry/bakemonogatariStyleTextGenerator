import React from 'react';
import { Button, Select, Checkbox, Input, Slider } from 'antd';

const { TextArea } = Input;

const TopTextSettings = ({ 
  state, 
  setState, 
  colorMap, 
  openColorPicker, 
  addSpacesToText,
  updatePreview
}) => {
  // 处理状态更新
  const handleStateChange = (key, value) => {
    console.log(key, value)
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
      <h3 className="section-title">顶部文字</h3>
      <div className="textarea-controls">
        <Button 
          className="add-space-btn" 
          id="top-text-space-btn" 
          disabled={state.topText.length < 2}
          onClick={() => handleAddSpaces('topText')}
        >
          一键添加空格（包括换行符）
        </Button>
      </div>
      <TextArea 
        id="top-text" 
        value={state.topText}
        onChange={(e) => handleStateChange('topText', e.target.value)}
        rows={4}
      />
      <div className="settings-group">
        <div className="setting-item">
          <label>字体大小:</label>
          <div className="slider-control-group">
            <Button 
              className="slider-btn" 
              onClick={() => handleSliderBtnClick('topFontSize', '-')}
            >
              -
            </Button>
            <Slider
              id="top-font-size"
              min={1}
              max={100}
              value={state.topFontSize}
              onChange={(value) => handleStateChange('topFontSize', value)}
              style={{ flex: 1, margin: '0 10px' }}
            />
            <Button 
              className="slider-btn" 
              onClick={() => handleSliderBtnClick('topFontSize', '+')}
            >
              +
            </Button>
            <span id="top-font-size-value" className="slider-value">{state.topFontSize}</span>
          </div>
        </div>
        <div className="setting-item">
          <label>颜色:</label>
          <Select 
            id="top-color" 
            value={state.topColor}
            onChange={(value) => handleStateChange('topColor', value)}
            style={{ width: '100px' }}
          >
            {Object.keys(colorMap).map(color => (
              <Select.Option key={color} value={color}>{color}</Select.Option>
            ))}
            <Select.Option value="自定义">自定义</Select.Option>
          </Select>
          <Button id="top-custom-color" onClick={() => openColorPicker('top')}>
            自定
          </Button>
        </div>
        <div className="setting-item">
          <label>类型:</label>
          <Select 
            id="top-font-family" 
            value={state.topFontFamily}
            onChange={(value) => handleStateChange('topFontFamily', value)}
            style={{ width: '150px' }}
          >
            <Select.Option value="HGPMinchoB">汉字/假名/数字</Select.Option>
            <Select.Option value="Monotype Corsiva">字母</Select.Option>
          </Select>
        </div>
        <div className="setting-item">
          <Checkbox 
            id="top-visible" 
            checked={state.topVisible}
            onChange={(e) => handleStateChange('topVisible', e.target.checked)}
          >
            显示
          </Checkbox>
        </div>
        <div className="setting-item">
          <Checkbox 
            id="top-bold" 
            checked={state.topBold}
            onChange={(e) => handleStateChange('topBold', e.target.checked)}
          >
            加粗(明朝体不可用)
          </Checkbox>
        </div>
        <div className="setting-item">
          <label>对齐:</label>
          <Select 
            id="top-align" 
            value={state.topAlign}
            onChange={(value) => handleStateChange('topAlign', value)}
            style={{ width: '100px' }}
          >
            <Select.Option value="left">左对齐</Select.Option>
            <Select.Option value="center">居中</Select.Option>
            <Select.Option value="right">右对齐</Select.Option>
          </Select>
        </div>
      </div>
      {/* 顶部副文本 */}
      <div className="sub-section">
        <h4 className="sub-section-title">顶部副文本</h4>
        <div className="textarea-controls">
          <Button 
            className="add-space-btn" 
            id="top-sub-text-space-btn"
            onClick={() => handleAddSpaces('topSubText')}
          >
            一键添加空格（包括换行符）
          </Button>
        </div>
        <TextArea 
          className="editable sub-text" 
          id="top-sub-text" 
          value={state.topSubText}
          onChange={(e) => handleStateChange('topSubText', e.target.value)}
          rows={2}
        />
        <div className="settings-group">
          <div className="setting-item">
            <Checkbox 
              id="top-sub-visible" 
              checked={state.topSubVisible}
              onChange={(e) => handleStateChange('topSubVisible', e.target.checked)}
            >
              显示
            </Checkbox>
          </div>
          <div className="setting-item">
            <label>字体大小:</label>
            <div className="slider-control-group">
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('topSubFontSize', '-')}
              >
                -
              </Button>
              <Slider
                id="top-sub-font-size"
                min={1}
                max={100}
                value={state.topSubFontSize}
                onChange={(value) => handleStateChange('topSubFontSize', value)}
                style={{ flex: 1, margin: '0 10px' }}
              />
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('topSubFontSize', '+')}
              >
                +
              </Button>
              <span id="top-sub-font-size-value" className="slider-value">{state.topSubFontSize}</span>
            </div>
          </div>
          <div className="setting-item">
            <label>颜色:</label>
            <Select 
              id="top-sub-color" 
              value={state.topSubColor}
              onChange={(value) => handleStateChange('topSubColor', value)}
              style={{ width: '100px' }}
            >
              {Object.keys(colorMap).map(color => (
                <Select.Option key={color} value={color}>{color}</Select.Option>
              ))}
              <Select.Option value="自定义">自定义</Select.Option>
            </Select>
            <Button className="sub-custom-color" data-target="top-sub" onClick={() => openColorPicker('top-sub')}>
              自定
            </Button>
          </div>
          <div className="setting-item">
            <label>类型:</label>
            <Select 
              id="top-sub-font-family" 
              value={state.topSubFontFamily}
              onChange={(value) => handleStateChange('topSubFontFamily', value)}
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
                onClick={() => handleSliderBtnClick('topSubOffsetY', '-')}
              >
                -
              </Button>
              <Slider
                id="top-sub-offset-y"
                min={-300}
                max={300}
                value={state.topSubOffsetY}
                onChange={(value) => handleStateChange('topSubOffsetY', value)}
                style={{ flex: 1, margin: '0 10px' }}
              />
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('topSubOffsetY', '+')}
              >
                +
              </Button>
              <span id="top-sub-offset-y-value" className="slider-value">{state.topSubOffsetY}</span>
            </div>
          </div>
          <div className="setting-item">
            <label>左右偏移:</label>
            <div className="slider-control-group">
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('topSubOffsetX', '-')}
              >
                -
              </Button>
              <Slider
                id="top-sub-offset-x"
                min={-300}
                max={300}
                value={state.topSubOffsetX}
                onChange={(value) => handleStateChange('topSubOffsetX', value)}
                style={{ flex: 1, margin: '0 10px' }}
              />
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('topSubOffsetX', '+')}
              >
                +
              </Button>
              <span id="top-sub-offset-x-value" className="slider-value">{state.topSubOffsetX}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopTextSettings;