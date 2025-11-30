import React from 'react';
import { Button, Select, Checkbox, Input, Slider } from 'antd';

const { TextArea } = Input;

const MiddleTextSettings = ({ 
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
      <h3 className="section-title">中部文字</h3>
      <div className="textarea-controls">
        <Button 
          className="add-space-btn" 
          id="middle-text-space-btn"
          onClick={() => handleAddSpaces('middleText')}
        >
          一键添加空格（包括换行符）
        </Button>
      </div>
      <TextArea 
        id="middle-text" 
        value={state.middleText}
        onChange={(e) => handleStateChange('middleText', e.target.value)}
        rows={4}
      />
      <div className="settings-group">
        <div className="setting-item">
          <label>字体大小:</label>
          <div className="slider-control-group">
            <Button 
              className="slider-btn" 
              onClick={() => handleSliderBtnClick('middleFontSize', '-')}
            >
              -
            </Button>
            <Slider
              id="middle-font-size"
              min={1}
              max={100}
              value={state.middleFontSize}
              onChange={(value) => handleStateChange('middleFontSize', value)}
              style={{ flex: 1, margin: '0 10px' }}
            />
            <Button 
              className="slider-btn" 
              onClick={() => handleSliderBtnClick('middleFontSize', '+')}
            >
              +
            </Button>
            <span id="middle-font-size-value" className="slider-value">{state.middleFontSize}</span>
          </div>
        </div>
        <div className="setting-item">
          <label>颜色:</label>
          <Select 
            id="middle-color" 
            value={state.middleColor}
            onChange={(value) => handleStateChange('middleColor', value)}
            style={{ width: '100px' }}
          >
            {Object.keys(colorMap).map(color => (
              <Select.Option key={color} value={color}>{color}</Select.Option>
            ))}
            <Select.Option value="自定义">自定义</Select.Option>
          </Select>
          <Button id="middle-custom-color" onClick={() => openColorPicker('middle')}>
            自定
          </Button>
        </div>
        <div className="setting-item">
          <label>类型:</label>
          <Select 
            id="middle-font-family" 
            value={state.middleFontFamily}
            onChange={(value) => handleStateChange('middleFontFamily', value)}
            style={{ width: '150px' }}
          >
            <Select.Option value="HGPMinchoB">汉字/假名/数字</Select.Option>
            <Select.Option value="Monotype Corsiva">字母</Select.Option>
          </Select>
        </div>
        <div className="setting-item">
          <Checkbox 
            id="middle-visible" 
            checked={state.middleVisible}
            onChange={(e) => handleStateChange('middleVisible', e.target.checked)}
          >
            显示
          </Checkbox>
        </div>
        <div className="setting-item">
          <Checkbox 
            id="middle-bold" 
            checked={state.middleBold}
            onChange={(e) => handleStateChange('middleBold', e.target.checked)}
          >
            加粗(明朝体不可用)
          </Checkbox>
        </div>
      </div>
      {/* 中部副文本1 */}
      <div className="sub-section">
        <h4 className="sub-section-title">中部副文本Ⅰ</h4>
        <div className="textarea-controls">
          <Button 
            className="add-space-btn" 
            id="middle-sub1-text-space-btn"
            onClick={() => handleAddSpaces('middleSub1Text')}
          >
            一键添加空格（包括换行符）
          </Button>
        </div>
        <TextArea 
          className="editable sub-text" 
          id="middle-sub1-text" 
          value={state.middleSub1Text}
          onChange={(e) => handleStateChange('middleSub1Text', e.target.value)}
          rows={2}
        />
        <div className="settings-group">
          <div className="setting-item">
            <Checkbox 
              id="middle-sub1-visible" 
              checked={state.middleSub1Visible}
              onChange={(e) => handleStateChange('middleSub1Visible', e.target.checked)}
            >
              显示
            </Checkbox>
          </div>
          <div className="setting-item">
            <label>字体大小:</label>
            <div className="slider-control-group">
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('middleSub1FontSize', '-')}
              >
                -
              </Button>
              <Slider
                  id="middle-sub1-font-size"
                  min={1}
                  max={100}
                  value={state.middleSub1FontSize}
                  onChange={(value) => handleStateChange('middleSub1FontSize', value)}
                  style={{ flex: 1, margin: '0 10px' }}
                />
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('middleSub1FontSize', '+')}
              >
                +
              </Button>
              <span id="middle-sub1-font-size-value" className="slider-value">{state.middleSub1FontSize}</span>
            </div>
          </div>
          <div className="setting-item">
            <label>颜色:</label>
            <Select 
              id="middle-sub1-color" 
              value={state.middleSub1Color}
              onChange={(value) => handleStateChange('middleSub1Color', value)}
              style={{ width: '100px' }}
            >
              {Object.keys(colorMap).map(color => (
                <Select.Option key={color} value={color}>{color}</Select.Option>
              ))}
              <Select.Option value="自定义">自定义</Select.Option>
            </Select>
            <Button className="sub-custom-color" data-target="middle-sub1" onClick={() => openColorPicker('middle-sub1')}>
              自定
            </Button>
          </div>
          <div className="setting-item">
            <label>类型:</label>
            <Select 
              id="middle-sub1-font-family" 
              value={state.middleSub1FontFamily}
              onChange={(value) => handleStateChange('middleSub1FontFamily', value)}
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
                onClick={() => handleSliderBtnClick('middleSub1OffsetY', '-')}
              >
                -
              </Button>
              <Slider
                  id="middle-sub1-offset-y"
                  min={-300}
                  max={300}
                  value={state.middleSub1OffsetY}
                  onChange={(value) => handleStateChange('middleSub1OffsetY', value)}
                  style={{ flex: 1, margin: '0 10px' }}
                />
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('middleSub1OffsetY', '+')}
              >
                +
              </Button>
              <span id="middle-sub1-offset-y-value" className="slider-value">{state.middleSub1OffsetY}</span>
            </div>
          </div>
          <div className="setting-item">
            <label>左右偏移:</label>
            <div className="slider-control-group">
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('middleSub1OffsetX', '-')}
              >
                -
              </Button>
              <Slider
                  id="middle-sub1-offset-x"
                  min={-300}
                  max={300}
                  value={state.middleSub1OffsetX}
                  onChange={(value) => handleStateChange('middleSub1OffsetX', value)}
                  style={{ flex: 1, margin: '0 10px' }}
                />
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('middleSub1OffsetX', '+')}
              >
                +
              </Button>
              <span id="middle-sub1-offset-x-value" className="slider-value">{state.middleSub1OffsetX}</span>
            </div>
          </div>
        </div>
      </div>
      {/* 中部副文本2 */}
      <div className="sub-section">
        <h4 className="sub-section-title">中部副文本Ⅱ</h4>
        <div className="textarea-controls">
          <Button 
            className="add-space-btn" 
            id="middle-sub2-text-space-btn"
            onClick={() => handleAddSpaces('middleSub2Text')}
          >
            一键添加空格（包括换行符）
          </Button>
        </div>
        <TextArea 
          className="editable sub-text" 
          id="middle-sub2-text" 
          value={state.middleSub2Text}
          onChange={(e) => handleStateChange('middleSub2Text', e.target.value)}
          rows={2}
        />
        <div className="settings-group">
          <div className="setting-item">
            <Checkbox 
              id="middle-sub2-visible" 
              checked={state.middleSub2Visible}
              onChange={(e) => handleStateChange('middleSub2Visible', e.target.checked)}
            >
              显示
            </Checkbox>
          </div>
          <div className="setting-item">
            <label>字体大小:</label>
            <div className="slider-control-group">
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('middleSub2FontSize', '-')}
              >
                -
              </Button>
              <Slider
                  id="middle-sub2-font-size"
                  min={1}
                  max={100}
                  value={state.middleSub2FontSize}
                  onChange={(value) => handleStateChange('middleSub2FontSize', value)}
                  style={{ flex: 1, margin: '0 10px' }}
                />
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('middleSub2FontSize', '+')}
              >
                +
              </Button>
              <span id="middle-sub2-font-size-value" className="slider-value">{state.middleSub2FontSize}</span>
            </div>
          </div>
          <div className="setting-item">
            <label>颜色:</label>
            <Select 
              id="middle-sub2-color" 
              value={state.middleSub2Color}
              onChange={(value) => handleStateChange('middleSub2Color', value)}
              style={{ width: '100px' }}
            >
              {Object.keys(colorMap).map(color => (
                <Select.Option key={color} value={color}>{color}</Select.Option>
              ))}
              <Select.Option value="自定义">自定义</Select.Option>
            </Select>
            <Button className="sub-custom-color" data-target="middle-sub2" onClick={() => openColorPicker('middle-sub2')}>
              自定
            </Button>
          </div>
          <div className="setting-item">
            <label>类型:</label>
            <Select 
              id="middle-sub2-font-family" 
              value={state.middleSub2FontFamily}
              onChange={(value) => handleStateChange('middleSub2FontFamily', value)}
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
                onClick={() => handleSliderBtnClick('middleSub2OffsetY', '-')}
              >
                -
              </Button>
              <Slider
                  id="middle-sub2-offset-y"
                  min={-300}
                  max={300}
                  value={state.middleSub2OffsetY}
                  onChange={(value) => handleStateChange('middleSub2OffsetY', value)}
                  style={{ flex: 1, margin: '0 10px' }}
                />
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('middleSub2OffsetY', '+')}
              >
                +
              </Button>
              <span id="middle-sub2-offset-y-value" className="slider-value">{state.middleSub2OffsetY}</span>
            </div>
          </div>
          <div className="setting-item">
            <label>左右偏移:</label>
            <div className="slider-control-group">
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('middleSub2OffsetX', '-')}
              >
                -
              </Button>
              <Slider
                  id="middle-sub2-offset-x"
                  min={-300}
                  max={300}
                  value={state.middleSub2OffsetX}
                  onChange={(value) => handleStateChange('middleSub2OffsetX', value)}
                  style={{ flex: 1, margin: '0 10px' }}
                />
              <Button 
                className="slider-btn" 
                onClick={() => handleSliderBtnClick('middleSub2OffsetX', '+')}
              >
                +
              </Button>
              <span id="middle-sub2-offset-x-value" className="slider-value">{state.middleSub2OffsetX}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiddleTextSettings;