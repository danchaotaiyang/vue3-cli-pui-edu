(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
    typeof define === 'function' && define.amd ? define(['exports'], factory) :
    (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.custom = {}));
}(this, (function (exports) { 'use strict';

    /**
     ==================================================
     Numeric data manipulation
     数字类型数据处理
     ==================================================
     */
    /**
     * 创建指定位数的随机数字的字符串
     * @param { Number } [digit = 1] 创建随机数位数
     * @return { String } 返回随机数字字符串 (存在0开头)
     * */
    var createRandomNumber = function (digit) {
        if (digit === void 0) { digit = 1; }
        var _digit_ = Number(digit);
        if (isNaN(_digit_) || _digit_ < 1) {
            return '';
        }
        var random = '';
        for (var i = 0; i < _digit_; i++) {
            random += Math.floor(Math.random() * 10);
        }
        return random;
    };
    /**
     * 创建指定范围数字
     * @param { Number } [min = 0] 创建随机数位数
     * @param { Number } [max = 255] 创建随机数位数
     * @return { String } 返回随机数字
     * */
    var createRandomNumberRange = function (min, max) {
        if (min === void 0) { min = 0; }
        if (max === void 0) { max = 255; }
        return Math.floor(Math.random() * (max - min + 1)) + min;
    };
    var chnNumChar = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
    var chnNumCharCapital = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];
    var chnUnitChar = ['', '十', '百', '千'];
    var chnUnitCharCapital = ['', '拾', '佰', '仟'];
    var chnUnitSection = ['', '万', '亿', '万亿', '亿亿'];
    /**
     * Arabic数字转为汉字数字
     * @param { Number } number 任意正整数
     * @param { Object } option 选项
     * @param { Boolean } [option.idealize=false] 理想显示
     * @param { Boolean } [option.capital=false] 是否为大写
     * @return { String } 返回汉化数字
     */
    var localizeNumber = function (number, option) {
        if (option === void 0) { option = {}; }
        var unitPos = 0;
        var strIns = '', chnStr = '';
        var needZero = false;
        var _a = option.idealize, idealize = _a === void 0 ? false : _a, _b = option.capital, capital = _b === void 0 ? false : _b;
        var _chnNumChar_ = capital ? chnNumCharCapital : chnNumChar;
        var _chnUnitChar_ = capital ? chnUnitCharCapital : chnUnitChar;
        if (number === 0) {
            return _chnNumChar_[0];
        }
        var SectionToChinese = function (section) {
            var strIns = '';
            var chnStr = '';
            var unitPos = 0;
            var zero = true;
            var special = section > 9 && section < 20;
            while (section > 0) {
                var v = section % 10;
                if (v === 0) {
                    if (!zero) {
                        zero = true;
                        chnStr = _chnNumChar_[v] + chnStr;
                    }
                }
                else {
                    zero = false;
                    strIns = _chnNumChar_[v];
                    if (!idealize && special && section === 1) {
                        strIns = _chnUnitChar_[unitPos];
                    }
                    else {
                        strIns += _chnUnitChar_[unitPos];
                    }
                    chnStr = strIns + chnStr;
                }
                unitPos++;
                section = Math.floor(section / 10);
            }
            return chnStr;
        };
        while (number > 0) {
            var section = number % 10000;
            if (needZero) {
                chnStr = _chnNumChar_[0] + chnStr;
            }
            strIns = SectionToChinese(section);
            strIns += (section !== 0) ? chnUnitSection[unitPos] : chnUnitSection[0];
            chnStr = strIns + chnStr;
            needZero = (section < 1000) && (section > 0);
            number = Math.floor(number / 10000);
            unitPos++;
        }
        return chnStr;
    };
    /**
     * 校验数字是奇数还是偶数
     * @param { number } num 校验数字
     * @return { boolean } 是否为偶数
     * */
    var isEven = function (num) { return num % 2 === 0; };
    /**
     * 求数字的平均值
     * @param { ...number } args 参与计算数字
     * @return { number } 平均数
     * */
    var average = function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        return args.reduce(function (a, b) { return a + b; }) / args.length;
    };

    /**
     ==================================================
     Character type data manipulation
     字符类型数据处理
     ==================================================
     */
    // 默认去掉了容易混淆的字符oOLl,9gq,Vv,Uu,I1
    var _charts_ = 'ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678';
    /**
     * @param { Number } [digit = 1] 随机字符串长度
     * @return { String } 返回指定长度随机字符串
     */
    var createRandomString = function (digit) {
        if (digit === void 0) { digit = 1; }
        var _digit_ = Number(digit);
        if (isNaN(_digit_) || _digit_ < 1) {
            return '';
        }
        var random = '';
        var len = _charts_.length;
        for (var i = 0; i < _digit_; i++) {
            random += _charts_.charAt(Math.floor(Math.random() * len));
        }
        return random;
    };
    /**
     * 字符串转全角
     * @param { String } content 任意字符串
     * @return { String } 返回转全角后的字符串
     */
    var toDBC = function (content) {
        var _result_ = '';
        if (content === '') {
            return _result_;
        }
        for (var i = 0; i < content.length; i++) {
            if (content.charCodeAt(i) === 32) {
                _result_ = _result_ + String.fromCharCode(12288);
            }
            else if (content.charCodeAt(i) === 10) {
                _result_ = _result_ + String.fromCharCode(content.charCodeAt(i));
            }
            else if (content.charCodeAt(i) < 127) {
                _result_ = _result_ + String.fromCharCode(content.charCodeAt(i) + 65248);
            }
            else {
                _result_ = _result_ + String.fromCharCode(content.charCodeAt(i));
            }
        }
        return _result_;
    };
    /**
     * 字符串转半角
     * @param { String } content 任意字符串
     * @return { String } 返回转半角后的字符串
     */
    var toSBC = function (content) {
        var _result_ = '';
        if (content === '') {
            return _result_;
        }
        for (var i = 0; i < content.length; i++) {
            if (content.charCodeAt(i) > 65280 && content.charCodeAt(i) < 65375) {
                _result_ += String.fromCharCode(content.charCodeAt(i) - 65248);
            }
            else if (content.charCodeAt(i) === 12288) {
                _result_ += String.fromCharCode(32);
            }
            else {
                _result_ += String.fromCharCode(content.charCodeAt(i));
            }
        }
        return _result_;
    };
    /**
     * 校验链接地址
     * @param { string } uri 英文字符串
     * @return { string } 首字母大写字符串
     * */
    var testURL = function (uri) {
        var _reg_exp_str_ = '^((https|http|ftp|rtsp|mms)?://)'
            + '?(([0-9a-z_!~*\'().&=+$%-]+: )?[0-9a-z_!~*\'().&=+$%-]+@)?'
            + '(([0-9]{1,3}\.){3}[0-9]{1,3}'
            + '|'
            + '([0-9a-z_!~*\'()-]+\.)*'
            + '([0-9a-z][0-9a-z-]{0,61})?[0-9a-z]\.'
            + '[a-z]{2,6})'
            + '(:[0-9]{1,4})?'
            + '((/?)|'
            + '(/\.+)+/?)$';
        var _regexp_ = new RegExp(_reg_exp_str_);
        return _regexp_.test(uri);
    };

    /**
     ==================================================
     Object type data manipulation
     对象类型数据处理
     ==================================================
     */
    /**
     * 判断是否为空值
     * @param value 任意类型值
     * @return { boolean } 是否为空值
     * */
    var isEmpty = function (value) {
        return !value && value !== 0 || Array.isArray(value) && !value.length || value instanceof Object && !Object.keys(value).length;
    };
    /**
     * 判断是否为对象
     * @param value 任意数据类型值
     * @return { Boolean } 返回是否为object类型
     */
    var isObject = function (value) {
        return typeof value === 'object' && value !== null && !Array.isArray(value);
    };

    /**
     ==================================================
     Array type data manipulation
     数组类型数据处理
     ==================================================
     */
    /**
     * 打乱数组顺序
     * @param { ...any } value 任意类型项的数组
     * @return { array } 打乱顺序后的数组
     * */
    var shuffleArray = function (value) { return value.sort(function () { return 0.5 - Math.random(); }); };

    /**
     ==================================================
     Date time type data manipulation
     日期时间类型数据处理
     ==================================================
     */
    var millisecondInDay = 86400000;
    var dateFormat = ['年', '个月', '天', '小时', '分钟', '秒'];
    /**
     * 检查日期是否合法
     * @param date 检查日期
     * @return { boolean } 是否为合法日期
     * */
    var validateDate = function (date) {
        var __date__ = new Date(date);
        return !isNaN(__date__.getTime());
    };
    /**
     * 查询年份是否为闰年
     * @param { number } year 查询年份
     * @return { boolean } 返回是否为闰年
     * */
    var isLeap = function (year) { return (year % 4) === 0 && (year % 100) !== 0 || (year % 400) === 0; };
    /**
     * 查询月份天数
     * @param { number } year 查询年份
     * @param { number } month 查询月份
     * @return { number } 月份天数
     * */
    var daysInMonth = function (year, month) {
        return new Date(year, month + 1, 0).getDate();
    };
    /**
     * 查询年份天数
     * @param { number } year 查询年份
     * @return { number } 年份天数
     * */
    var daysInYear = function (year) {
        var _days_ = 365;
        var _year_ = year || new Date().getFullYear();
        if (isLeap(_year_)) {
            _days_ += 1;
        }
        return _days_;
    };
    /**
     * 查找日期位于一年中的第几天
     * @param { any } date 查找目标日期
     * @return { number } 索引
     * */
    var dayIndex = function (date) {
        var _date_full_ = new Date(date);
        var _date_year_ = new Date(_date_full_.getFullYear().toString());
        var _date_index_ = (_date_full_ - (_date_year_)) / millisecondInDay;
        return Math.ceil(_date_index_) + 1;
    };
    /**
     * @params {Date|String|Number} startTime - 开始时间
     * @params {Date|String|Number} endTime - 结束时间
     * @params {Array[String]} format - 格式化
     * @return {Object|null} 返回时间数据
     */
    var duration = function (startTime, endTime, format) {
        if (format === void 0) { format = dateFormat; }
        var result = {};
        if (!validateDate(startTime) || !validateDate(endTime)) {
            return null;
        }
        var _start_time_ = new Date(startTime);
        var _end_time_ = new Date(endTime);
        var _years_ = {};
        var _count_ = {};
        var _leaps_ = {};
        var _start_year_ = _start_time_.getFullYear();
        var _start_month_ = _start_time_.getMonth();
        var _start_days_in_month_ = daysInMonth(_start_year_, _start_month_);
        var _start_day_ = _start_time_.getDate();
        var _start_h_ = _start_time_.getHours();
        var _start_m_ = _start_time_.getMinutes();
        var _start_s_ = _start_time_.getSeconds();
        /*console.group('开始时间');
        console.log(_start_year_, _start_month_, _start_days_in_month_, _start_day_, _start_h_, _start_m_, _start_s_);
        console.groupEnd();*/
        var _end_year_ = _end_time_.getFullYear();
        var _end_month_ = _end_time_.getMonth();
        var _end_days_in_month_ = daysInMonth(_end_year_, _end_month_);
        var _end_day_ = _end_time_.getDate();
        var _end_h_ = _end_time_.getHours();
        var _end_m_ = _end_time_.getMinutes();
        var _end_s_ = _end_time_.getSeconds();
        /*console.group('结束时间');
        console.log(_end_year_, _end_month_, _end_days_in_month_, _end_day_, _end_h_, _end_m_, _end_s_);
        console.groupEnd();*/
        var _duration_year_ = _end_year_ - _start_year_;
        var _month_total_ = (12 - _start_month_) + _end_month_;
        var _duration_month_ = _end_month_ >= _start_month_
            ? _end_month_ - _start_month_
            : _month_total_;
        if (_end_month_ < _start_month_) {
            _duration_year_ -= 1;
        }
        var _day_total_ = (_start_days_in_month_ - _start_day_) + _end_day_;
        var _duration_day_ = _end_day_ >= _start_day_
            ? _end_day_ - _start_day_
            : _day_total_;
        if (_end_day_ < _start_day_) {
            _duration_month_ -= 1;
            if (_duration_month_ < 0) {
                _duration_month_ = 12 + _duration_month_;
                _duration_year_ -= 1;
            }
        }
        var _h_total_ = (24 - _start_h_) + _end_h_;
        var _duration_h_ = _end_h_ >= _start_h_
            ? _end_h_ - _start_h_
            : _h_total_;
        if (_end_h_ < _start_h_) {
            _duration_day_ -= 1;
            if (_duration_day_ < 0) {
                _duration_day_ = _end_days_in_month_ + _duration_day_;
                _duration_month_ -= 1;
            }
            if (_duration_month_ < 0) {
                _duration_month_ = 12 + _duration_month_;
                _duration_year_ -= 1;
            }
        }
        var _m_total_ = (60 - _start_m_) + _end_m_;
        var _duration_m_ = _end_m_ >= _start_m_
            ? _end_m_ - _start_m_
            : _m_total_;
        if (_end_m_ < _start_m_) {
            _duration_h_ -= 1;
            if (_duration_h_ < 0) {
                _duration_h_ = 24 + _duration_h_;
                _duration_day_ -= 1;
            }
            if (_duration_day_ < 0) {
                _duration_day_ = _end_days_in_month_ + _duration_day_;
                _duration_month_ -= 1;
            }
            if (_duration_month_ < 0) {
                _duration_month_ = 12 + _duration_month_;
                _duration_year_ -= 1;
            }
        }
        var _s_total_ = (60 - _start_s_) + _end_s_;
        var _duration_s_ = _end_s_ >= _start_s_
            ? _end_s_ - _start_s_
            : _s_total_;
        if (_end_s_ < _start_s_) {
            _duration_m_ -= 1;
            if (_duration_m_ < 0) {
                _duration_m_ = 60 + _duration_m_;
                _duration_h_ -= 1;
            }
            if (_duration_h_ < 0) {
                _duration_h_ = 24 + _duration_h_;
                _duration_day_ -= 1;
            }
            if (_duration_day_ < 0) {
                _duration_day_ = _end_days_in_month_ + _duration_day_;
                _duration_month_ -= 1;
            }
            if (_duration_month_ < 0) {
                _duration_month_ = 12 + _duration_month_;
                _duration_year_ -= 1;
            }
        }
        /*console.group('距离');
        console.log(_duration_year_, _duration_month_, _duration_day_, _duration_h_, _duration_m_, _duration_s_);
        console.groupEnd();*/
        if (_duration_m_ > 60) {
            _duration_m_ = _duration_m_ - 60;
            _duration_h_ += 1;
        }
        if (_duration_h_ > 24) {
            _duration_h_ = _duration_h_ - 24;
            _duration_day_ += 1;
        }
        if (_duration_day_ > _end_days_in_month_) {
            _duration_day_ = _duration_day_ - _end_days_in_month_;
            _duration_month_ += 1;
        }
        if (_duration_month_ > 12) {
            _duration_month_ = _duration_month_ - 12;
            _duration_year_ += 1;
        }
        var _total_value_ = [_duration_year_, _duration_month_, _duration_day_, _duration_h_, _duration_m_, _duration_s_];
        var _total_format_ = [];
        var _total_localize_ = [];
        _total_value_.forEach(function (item, index) {
            var translate = format[index];
            if (item !== 0) {
                _total_format_.push(item + translate);
                _total_localize_.push(localizeNumber(item, { idealize: !1 }) + translate);
            }
        });
        var _total_ = [_total_value_, _total_format_, _total_localize_];
        result.years = _years_;
        result.total = _total_;
        result.count = _count_;
        result.leaps = _leaps_;
        return result;
    };

    /**
     * RGB颜色转十六进制
     * @param { number | string } a1 红色
     * @param { number } a2 绿色
     * @param { number } a3 蓝色
     * @param { number } a4 透明度
     * @return { string } 十六进制颜色值
     * */
    var rgbToHex = function (a1, a2, a3, a4) {
        var hex = '#';
        var rgb = [0, 0, 0];
        if (typeof a1 === 'string' && a1 !== '') {
            if (!(/^(rgba?|RGBA?)\(.+\)$/.test(a1))) {
                throw new Error('参数不是合法颜色值');
            }
            var hex_1 = a1.replace(/(?:\(|\)|rgba?|RGBA?)*/g, '').split(',');
            hex_1.map(function (d, i) { return rgb[i] = +d; });
        }
        else {
            if (typeof a1 === 'number') {
                rgb[0] = a1;
            }
            if (typeof a2 === 'number') {
                rgb[1] = a2;
            }
            if (typeof a3 === 'number') {
                rgb[2] = a3;
            }
            if (typeof a4 === 'number') {
                rgb[3] = a4;
            }
        }
        rgb
            .map(function (d, i) {
            var max = i < 3 ? 255 : 1;
            return Math.max(0, d, Math.min(d, max));
        })
            .map(function (d, i) {
            if (i > 2) {
                d = Math.round(255 * d);
            }
            var item = d.toString(16);
            if (d < 16) {
                item = '0' + item;
            }
            hex += item;
        });
        return hex;
    };
    /**
     * 生成随机十六进制颜色
     * @return { string } 十六进制颜色值
     * */
    var createRandomColorHex = function () { return "#" + Math.floor(Math.random() * 0xffffff).toString(16).padEnd(6, '0'); };

    /**
     ==================================================
     BOM data manipulation
     元素类型处理
     ==================================================
     */
    /**
     * 获取元素offset top
     * @param { HTMLElement } ele 目标DOM元素
     * @param { Number } offset 干预值
     * @return { Number } 返回元素偏移值
     * */
    var getElementOffsetTop = function (ele, offset) {
        if (offset === void 0) { offset = 0; }
        var self = ele;
        var offsetTop = self.offsetTop;
        var parent = self['offsetParent'];
        while (parent) {
            offsetTop += parent['offsetTop'];
            parent = parent['offsetParent'];
        }
        return offsetTop + offset;
    };
    /**
     * 跳转到window滚动条指定位置
     * @param { number } x 横向滚动条位置
     * @param { number } y 纵向滚动条位置
     * */
    var scrollTo = function (x, y) {
        if (x === void 0) { x = 0; }
        if (y === void 0) { y = 0; }
        return window.scrollTo(x, y);
    };
    /**
     * 获取用户选择的文本
     * @return { number } 用户选择的文本
     * */
    var getSelectedText = function () {
        var selected = window.getSelection();
        if (selected) {
            return selected.toString();
        }
    };
    var scrollBarWidth;
    /**
     * 获取浏览器滚动条宽度
     * @return { number } 滚动条宽度
     * */
    var getScrollBarWidth = function () {
        if (scrollBarWidth !== undefined)
            return scrollBarWidth;
        var outer = document.createElement('div');
        outer.className = 'el-scrollbar__wrap';
        outer.style.visibility = 'hidden';
        outer.style.width = '100px';
        outer.style.position = 'absolute';
        outer.style.top = '-9999px';
        document.body.appendChild(outer);
        var widthNoScroll = outer.offsetWidth;
        outer.style.overflow = 'scroll';
        var inner = document.createElement('div');
        inner.style.width = '100%';
        outer.appendChild(inner);
        var widthWithScroll = inner.offsetWidth;
        outer.parentNode.removeChild(outer);
        scrollBarWidth = widthNoScroll - widthWithScroll;
        return scrollBarWidth;
    };
    /**
     * 获取浏览器窗口的尺寸
     * @return { any } 浏览器窗口的尺寸
     * */
    var getClientSize = function () {
        var innerWidth = window.innerWidth
            || document.documentElement.clientWidth
            || document.body.clientWidth;
        var innerHeight = window.innerHeight
            || document.documentElement.clientHeight
            || document.body.clientHeight;
        return { innerWidth: innerWidth, innerHeight: innerHeight };
    };

    /**
     ==================================================
     Browser data manipulation
     浏览器数据处理
     ==================================================
     */
    /**
     * 获取浏览器信息
     * @return { Object } 返回客户端信息
     * */
    var getBrowser = function () {
        var global = window;
        if (!global) {
            return null;
        }
        var document = global.document;
        var agent = global.navigator.userAgent.toLowerCase();
        //IE8+支持.返回浏览器渲染当前文档所用的模式
        //IE6,IE7:undefined.IE8:8(兼容模式返回7).IE9:9(兼容模式返回7||8)
        //IE10:10(兼容模式7||8||9)
        var IEMode = document.documentMode;
        //chrome
        var chrome = global.chrome || false;
        var System = {
            //user-agent
            agent: agent,
            //是否为IE
            isIE: /msie/.test(agent) || agent.indexOf('rv:11.0') > -1,
            //Gecko内核
            isGecko: agent.indexOf('gecko') > 0 && agent.indexOf('like gecko') < 0,
            //webkit内核
            isWebkit: agent.indexOf('webkit') > 0,
            //是否为标准模式
            isStrict: document.compatMode === 'CSS1Compat',
            //是否支持subtitle
            supportSubTitle: function () {
                return 'track' in document.createElement('track');
            },
            //是否支持scoped
            supportScope: function () {
                return 'scoped' in document.createElement('style');
            },
            //获取IE的版本号
            ieVersion: function () {
                try {
                    return agent.match(/msie ([\d.]+)/)[1] || (agent.indexOf('rv:11.0') > -1 ? '11.0' : 0);
                }
                catch (e) {
                    console.warn('ieVersion catch', e);
                    return IEMode;
                }
            },
            //Opera版本号
            operaVersion: function () {
                try {
                    if (global.opera) {
                        return agent.match(/opera.([\d.]+)/)[1];
                    }
                    else if (agent.indexOf('opr') > 0) {
                        return agent.match(/opr\/([\d.]+)/)[1];
                    }
                }
                catch (e) {
                    console.warn('operaVersion catch', e);
                    return 0;
                }
            },
            //描述:version过滤.如31.0.252.152 只保留31.0
            versionFilter: function () {
                if (arguments.length === 1 && typeof arguments[0] === 'string') {
                    var version = arguments[0];
                    var start = version.indexOf('.');
                    if (start > 0) {
                        var end = version.indexOf('.', start + 1);
                        if (end !== -1) {
                            return version.substr(0, end);
                        }
                    }
                    return version;
                }
                else if (arguments.length === 1) {
                    return arguments[0];
                }
                return 0;
            }
        };
        try {
            //浏览器类型(IE、Opera、Chrome、Safari、Firefox)
            System.type = System.isIE ? 'IE' :
                global.opera || (agent.indexOf('opr') > 0) ? 'Opera' :
                    (agent.indexOf('chrome') > 0) ? 'Chrome' :
                        //safari也提供了专门的判定方式
                        global.openDatabase ? 'Safari' :
                            (agent.indexOf('firefox') > 0) ? 'Firefox' :
                                'unknown';
            //版本号
            System.version = (System.type === 'IE') ? System.ieVersion() :
                (System.type === 'Firefox') ? agent.match(/firefox\/([\d.]+)/)[1] :
                    (System.type === 'Chrome') ? agent.match(/chrome\/([\d.]+)/)[1] :
                        (System.type === 'Opera') ? System.operaVersion() :
                            (System.type === 'Safari') ? agent.match(/version\/([\d.]+)/)[1] :
                                '0';
            //浏览器外壳
            System.shell = function () {
                //遨游浏览器
                if (agent.indexOf('maxthon') > 0) {
                    System.version = agent.match(/maxthon\/([\d.]+)/)[1] || System.version;
                    return '傲游浏览器';
                }
                //QQ浏览器
                if (agent.indexOf('qqbrowser') > 0) {
                    System.version = agent.match(/qqbrowser\/([\d.]+)/)[1] || System.version;
                    return 'QQ浏览器';
                }
                //搜狗浏览器
                if (agent.indexOf('se 2.x') > 0) {
                    return '搜狗浏览器';
                }
                //Chrome:也可以使用global.chrome && global.chrome.webstore判断
                if (chrome && System.type !== 'Opera') {
                    var external_1 = global.external, clientInfo = global.clientInformation, 
                    //客户端语言:zh-cn,zh.360下面会返回undefined
                    clientLanguage = clientInfo.languages;
                    //猎豹浏览器:或者agent.indexOf("lbbrowser")>0
                    if (external_1 && 'LiebaoGetVersion' in external_1) {
                        return '猎豹浏览器';
                    }
                    //百度浏览器
                    if (agent.indexOf('bidubrowser') > 0) {
                        System.version = agent.match(/bidubrowser\/([\d.]+)/)[1] ||
                            agent.match(/chrome\/([\d.]+)/)[1];
                        return '百度浏览器';
                    }
                    //360极速浏览器和360安全浏览器
                    if (System.supportSubTitle() && typeof clientLanguage === 'undefined') {
                        //object.key()返回一个数组.包含可枚举属性和方法名称
                        var storeKeyLen = Object.keys(chrome.webstore).length, v8Locale = 'v8Locale' in global;
                        return storeKeyLen > 1 ? '360极速浏览器' : '360安全浏览器';
                    }
                    return 'Chrome';
                }
                return System.type;
            };
            //浏览器名称(如果是壳浏览器,则返回壳名称)
            System.name = System.shell();
            //对版本号进行过滤过处理
            System.version = System.versionFilter(System.version);
        }
        catch (e) {
            console.warn('getBrowser catch', e);
        }
        return {
            client: System
        };
    };
    /**
     * 浏览器进入全屏模式
     * */
    var requestFullscreen = function () {
        var el = document.documentElement;
        var rfs = el.requestFullScreen || el.webkitRequestFullScreen || el.mozRequestFullScreen || el.msRequestFullscreen;
        if (rfs) {
            rfs.call(el);
        }
        else if (typeof window.ActiveXObject !== 'undefined') {
            var ws = new ActiveXObject('WScript.Shell');
            if (ws != null) {
                ws.SendKeys('{F11}');
            }
        }
    };
    /**
     * 浏览器退出全屏模式
     * */
    var exitFullscreen = function () {
        var el = document;
        var cfs = el.cancelFullScreen || el.mozCancelFullScreen || el.msExitFullscreen || el.webkitExitFullscreen || el.exitFullscreen;
        if (cfs) {
            cfs.call(el);
        }
        else if (typeof window.ActiveXObject !== 'undefined') {
            var ws = new ActiveXObject('WScript.Shell');
            if (ws != null) {
                ws.SendKeys('{F11}');
            }
        }
    };
    /**
     * 判断浏览器全屏状态
     * @return { Boolean } 返回是否为全屏状态
     * */
    var isFullscreen = function () { return Math.abs(window.screen.height - window.document.documentElement.clientHeight) <= getScrollBarWidth(); };

    exports.average = average;
    exports.createRandomColorHex = createRandomColorHex;
    exports.createRandomNumber = createRandomNumber;
    exports.createRandomNumberRange = createRandomNumberRange;
    exports.createRandomString = createRandomString;
    exports.dayIndex = dayIndex;
    exports.daysInMonth = daysInMonth;
    exports.daysInYear = daysInYear;
    exports.duration = duration;
    exports.exitFullscreen = exitFullscreen;
    exports.getBrowser = getBrowser;
    exports.getClientSize = getClientSize;
    exports.getElementOffsetTop = getElementOffsetTop;
    exports.getScrollBarWidth = getScrollBarWidth;
    exports.getSelectedText = getSelectedText;
    exports.isEmpty = isEmpty;
    exports.isEven = isEven;
    exports.isFullscreen = isFullscreen;
    exports.isLeap = isLeap;
    exports.isObject = isObject;
    exports.localizeNumber = localizeNumber;
    exports.millisecondInDay = millisecondInDay;
    exports.requestFullscreen = requestFullscreen;
    exports.rgbToHex = rgbToHex;
    exports.scrollTo = scrollTo;
    exports.shuffleArray = shuffleArray;
    exports.testURL = testURL;
    exports.toDBC = toDBC;
    exports.toSBC = toSBC;
    exports.validateDate = validateDate;

    Object.defineProperty(exports, '__esModule', { value: true });

})));
