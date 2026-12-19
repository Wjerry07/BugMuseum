export type Experiment = {
  name: string;
  category: number;
  tag: string;
  description: string;
  why: string;
  repair: string;
  cases: [string, string][];
  bug: (x: string) => unknown;
  fix: (x: string) => unknown;
};
export const experiments: Experiment[] = [
  {
    // 8
    name: "买一件变十一件",
    category: 1,
    tag: "字符串拼接",
    description: "给购物车数量加 1。",
    why: "输入框返回字符串，加号优先拼接。",
    repair: "先转成数字，再增加数量。",
    cases: [
      ["1", "2"],
      ["20", "21"],
    ],
    bug: (x: string) => x + 1,
    fix: (x: string) => Number(x) + 1,
  },
  {
    // 9
    name: "负数走错楼层",
    category: 1,
    tag: "Math.floor",
    description: "把负数向零截断。",
    why: "floor 向负无穷取整，负数会再少一层。",
    repair: "用 trunc 丢弃小数部分。",
    cases: [
      ["-1.7", "-1"],
      ["3.5", "3"],
    ],
    bug: (x: string) => Math.floor(+x),
    fix: (x: string) => Math.trunc(+x),
  },
  {
    // 10
    name: "余额突然变负",
    category: 1,
    tag: "32 位溢出",
    description: "取整一个大额积分值。",
    why: "按位运算会先把数字压到有符号 32 位。",
    repair: "用 Math.trunc 保留安全整数范围。",
    cases: [
      ["2147483648", "2147483648"],
      ["13.7", "13"],
    ],
    bug: (x: string) => +x | 0,
    fix: (x: string) => Math.trunc(+x),
  },
  {
    // 11
    name: "倒退的轮播图",
    category: 1,
    tag: "取模",
    description: "在 5 张图片中循环定位下标。",
    why: "余数跟随被除数的符号，负下标取不到图片。",
    repair: "把余数平移到 0 至 4。",
    cases: [
      ["-1", "4"],
      ["6", "1"],
    ],
    bug: (x: string) => +x % 5,
    fix: (x: string) => ((+x % 5) + 5) % 5,
  },
  {
    // 12
    name: "混进来的单位",
    category: 1,
    tag: "parseFloat",
    description: "只接受完整的十进制数。",
    why: "parseFloat 遇到非数字后缀就停止。",
    repair: "先校验整段十进制文本。",
    cases: [
      ["12px", "无效"],
      ["3.5", "3.5"],
    ],
    bug: (x: string) => parseFloat(x),
    fix: (x: string) => (/^[+-]?\d+(\.\d+)?$/.test(x) ? +x : "无效"),
  },
  {
    // 13
    name: "空白卷也有分",
    category: 1,
    tag: "Number",
    description: "区分未填成绩与零分。",
    why: "空白字符被 Number 转换为零。",
    repair: "转换前先检查去掉空白后是否有内容。",
    cases: [
      [" ", "未填"],
      ["0", "0"],
    ],
    bug: (x: string) => Number(x),
    fix: (x: string) => (x.trim() ? Number(x) : "未填"),
  },
  {
    // 14
    name: "永远不相等",
    category: 1,
    tag: "NaN",
    description: "判断输入能否转成数字。",
    why: "NaN 与任何值做严格相等比较都为假。",
    repair: "对转换结果调用 Number.isNaN。",
    cases: [
      ["abc", "无效"],
      ["12", "有效"],
    ],
    bug: (x: string) => (+x === Number("NaN") ? "无效" : "有效"),
    fix: (x: string) => (Number.isNaN(+x) ? "无效" : "有效"),
  },
  {
    // 15
    name: "免费的反而最贵",
    category: 1,
    tag: "默认值",
    description: "缺省价格为 99，允许零元。",
    why: "逻辑或会把零当成缺失值。",
    repair: "只在 null 或 undefined 时取默认值。",
    cases: [
      ["0", "0"],
      ["null", "99"],
    ],
    bug: (x: string) => JSON.parse(x) || 99,
    fix: (x: string) => JSON.parse(x) ?? 99,
  },
  {
    // 16
    name: "失真的百分比",
    category: 1,
    tag: "运算顺序",
    description: "把小数换算为整数百分比。",
    why: "先舍入会把不足一半的比率清零。",
    repair: "乘以 100 以后再四舍五入。",
    cases: [
      ["0.42", "42"],
      ["1", "100"],
    ],
    bug: (x: string) => Math.round(+x) * 100,
    fix: (x: string) => Math.round(+x * 100),
  },
  {
    // 17
    name: "装不下的末页",
    category: 1,
    tag: "分页",
    description: "每页 10 条，计算所需页数。",
    why: "向下取整丢弃了不满一页的记录。",
    repair: "用向上取整为余数分配一页。",
    cases: [
      ["21", "3"],
      ["20", "2"],
    ],
    bug: (x: string) => Math.floor(+x / 10),
    fix: (x: string) => Math.ceil(+x / 10),
  },
  {
    // 18
    name: "会说谎的开关",
    category: 1,
    tag: "Boolean",
    description: "把 true 或 false 文本读成开关。",
    why: "所有非空字符串都是真值。",
    repair: "明确比较协议里的 true 字面量。",
    cases: [
      ["false", "false"],
      ["true", "true"],
    ],
    bug: (x: string) => Boolean(x),
    fix: (x: string) => x === "true",
  },
  {
    // 19
    name: "分母消失了",
    category: 1,
    tag: "除零",
    description: "把 120 元均分给指定人数。",
    why: "除数为零时浮点除法返回 Infinity。",
    repair: "只接受正整数人数。",
    cases: [
      ["0", "人数无效"],
      ["4", "30"],
    ],
    bug: (x: string) => 120 / +x,
    fix: (x: string) =>
      Number.isInteger(+x) && +x > 0 ? 120 / +x : "人数无效",
  },
  {
    // 20
    name: "科学计数法缩水",
    category: 1,
    tag: "parseInt",
    description: "把科学计数法还原成数字。",
    why: "parseInt 只读取指数符号之前的整数。",
    repair: "用 Number 解析完整数字。",
    cases: [
      ["1e3", "1000"],
      ["25", "25"],
    ],
    bug: (x: string) => parseInt(x, 10),
    fix: (x: string) => Number(x),
  },
  {
    // 21
    name: "被截断的文件",
    category: 1,
    tag: "字节单位",
    description: "把 KiB 换算成字节。",
    why: "把二进制 KiB 当成十进制 kB，容量会偏小。",
    repair: "按每 KiB 对应 1024 字节换算。",
    cases: [
      ["2", "2048"],
      ["0", "0"],
    ],
    bug: (x: string) => +x * 1000,
    fix: (x: string) => +x * 1024,
  },
  {
    // 22
    name: "负零的倒影",
    category: 1,
    tag: "Object.is",
    description: "检测输入是否为负零。",
    why: "严格相等把正零和负零视为相等。",
    repair: "用 Object.is 区分符号。",
    cases: [
      ["0", "false"],
      ["-0", "true"],
    ],
    bug: (x: string) => +x === -0,
    fix: (x: string) => Object.is(+x, -0),
  },
  {
    // 23
    name: "时薪少算一截",
    category: 1,
    tag: "进制换算",
    description: "将小时:分钟换算为十进制小时。",
    why: "把分钟当作百分位会低估工时。",
    repair: "将分钟除以 60 后再相加。",
    cases: [
      ["1:30", "1.5"],
      ["2:00", "2"],
    ],
    bug: (x: string) => Number(x.replace(":", ".")),
    fix: (x: string) => Number(x.split(":")[0]) + Number(x.split(":")[1]) / 60,
  },
  {
    // 24
    name: "十比二小",
    category: 5,
    tag: "Array.sort",
    description: "把逗号分隔的数字升序排列。",
    why: "默认排序按字符串逐个比较字符。",
    repair: "提供数值比较器，让差值决定先后。",
    cases: [
      ["2,10,1", "1,2,10"],
      ["3,1", "1,3"],
    ],
    bug: (x: string) => x.split(",").sort(),
    fix: (x: string) => x.split(",").sort((a, b) => +a - +b),
  },
  {
    // 25
    name: "进制大乱斗",
    category: 5,
    tag: "map(parseInt)",
    description: "把逗号分隔的十进制数字转成整数。",
    why: "map 传入的下标占用了 parseInt 的进制参数。",
    repair: "用单参数箭头函数，固定十进制。",
    cases: [
      ["1,2,3", "1,2,3"],
      ["9", "9"],
    ],
    bug: (x: string) => x.split(",").map(parseInt),
    fix: (x: string) => x.split(",").map((v) => parseInt(v, 10)),
  },
  {
    // 26
    name: "头号玩家失踪",
    category: 5,
    tag: "indexOf",
    description: "在名单中查找小明。",
    why: "首位索引 0 为假，找不到时的 -1 反而为真。",
    repair: "直接使用 includes 返回布尔值。",
    cases: [
      ["小明,小李", "true"],
      ["小王", "false"],
    ],
    bug: (x: string) => Boolean(x.split(",").indexOf("小明")),
    fix: (x: string) => x.split(",").includes("小明"),
  },
  {
    // 27
    name: "被开除的末位",
    category: 5,
    tag: "splice",
    description: "从名单中删除小王。",
    why: "搜索失败得到 -1，传给 splice 就从末尾删。",
    repair: "确认下标非负再删除。",
    cases: [
      ["甲,乙", "甲,乙"],
      ["甲,小王", "甲"],
    ],
    bug: (x: string) => {
      const a = x.split(",");
      a.splice(a.indexOf("小王"), 1);
      return a;
    },
    fix: (x: string) => {
      const a = x.split(",");
      const i = a.indexOf("小王");
      if (i >= 0) a.splice(i, 1);
      return a;
    },
  },
  {
    // 28
    name: "影分身座位",
    category: 5,
    tag: "Array.fill",
    description: "按姓名分配座位，再把第一座改为 VIP。",
    why: "fill 让所有位置指向同一个对象。",
    repair: "为每个座位创建独立对象。",
    cases: [
      ["甲,乙,丙", "VIP,乙,丙"],
      ["甲", "VIP"],
    ],
    bug: (x: string) => {
      const n = x.split(","),
        a = Array(n.length).fill({ name: "" });
      n.forEach((v, i) => (a[i].name = v));
      a[0].name = "VIP";
      return a.map((v) => v.name);
    },
    fix: (x: string) => {
      const a = x.split(",").map((name) => ({ name }));
      a[0].name = "VIP";
      return a.map((v) => v.name);
    },
  },
  {
    // 29
    name: "反转后回不去",
    category: 5,
    tag: "reverse",
    description: "倒序预览后查看原始队列。",
    why: "reverse 会直接调换原数组的元素。",
    repair: "先复制数组再反转预览。",
    cases: [
      ["a,b,c", "a,b,c"],
      ["a", "a"],
    ],
    bug: (x: string) => {
      const a = x.split(",");
      a.reverse();
      return a;
    },
    fix: (x: string) => {
      const a = x.split(",");
      [...a].reverse();
      return a;
    },
  },
  {
    // 30
    name: "少了一位嘉宾",
    category: 5,
    tag: "slice",
    description: "截取前三位嘉宾。",
    why: "slice 结束下标不包含在结果中。",
    repair: "传入最后一个需要的下标加一。",
    cases: [
      ["甲,乙,丙,丁", "甲,乙,丙"],
      ["甲,乙", "甲,乙"],
    ],
    bug: (x: string) => x.split(",").slice(0, 2),
    fix: (x: string) => x.split(",").slice(0, 3),
  },
  {
    // 31
    name: "空购物车崩溃",
    category: 5,
    tag: "reduce",
    description: "对 JSON 数字数组求和。",
    why: "空数组没有首项可充当累加器初值。",
    repair: "提供加法单位元 0，空数组也能求和。",
    cases: [
      ["[]", "0"],
      ["[2,3]", "5"],
    ],
    bug: (x: string) => (JSON.parse(x) as number[]).reduce((a, b) => a + b),
    fix: (x: string) => (JSON.parse(x) as number[]).reduce((a, b) => a + b, 0),
  },
  {
    // 32
    name: "零分被退赛",
    category: 5,
    tag: "filter",
    description: "从 JSON 成绩数组中剔除 null。",
    why: "Boolean 同时过滤掉了零分。",
    repair: "显式判断要排除的空值。",
    cases: [
      ["[0,null,8]", "0,8"],
      ["[1,2]", "1,2"],
    ],
    bug: (x: string) => JSON.parse(x).filter(Boolean),
    fix: (x: string) => (JSON.parse(x) as number[]).filter((v) => v !== null),
  },
  {
    // 33
    name: "漏网的坏苹果",
    category: 5,
    tag: "遍历时删除",
    description: "删除所有标记为坏的苹果。",
    why: "删除后下一个元素左移，下标自增跳过了它。",
    repair: "用 filter 生成保留项列表。",
    cases: [
      ["坏,坏,好", "好"],
      ["坏,好", "好"],
    ],
    bug: (x: string) => {
      const a = x.split(",");
      a.forEach((v, i) => {
        if (v === "坏") a.splice(i, 1);
      });
      return a;
    },
    fix: (x: string) => x.split(",").filter((v) => v !== "坏"),
  },
  {
    // 34
    name: "空班全员及格",
    category: 5,
    tag: "every",
    description: "检查是否有人且全员及格。",
    why: "空数组没有反例，every 默认返回真。",
    repair: "把人数大于零作为额外条件。",
    cases: [
      ["[]", "false"],
      ["[61,99]", "true"],
    ],
    bug: (x: string) => (JSON.parse(x) as number[]).every((v) => v >= 60),
    fix: (x: string) => {
      const a = JSON.parse(x) as number[];
      return a.length > 0 && a.every((v) => v >= 60);
    },
  },
  {
    // 35
    name: "复制品改写原件",
    category: 5,
    tag: "浅拷贝",
    description: "编辑副本作者后读取原作者。",
    why: "展开运算只复制第一层，内层作者仍然共享。",
    repair: "用 structuredClone 复制这组纯数据。",
    cases: [
      ["Alice", "Alice"],
      ["Bob", "Bob"],
    ],
    bug: (x: string) => {
      const a = { user: { name: x } },
        b = { ...a };
      b.user.name = "匿名";
      return a.user.name;
    },
    fix: (x: string) => {
      const a = { user: { name: x } },
        b = structuredClone(a);
      b.user.name = "匿名";
      return a.user.name;
    },
  },
  {
    // 36
    name: "撞名的钥匙",
    category: 5,
    tag: "对象键",
    description: "用两个独立对象作键，读取第一个值。",
    why: "普通对象把两个键都转成相同字符串。",
    repair: "Map 可以直接使用对象身份作为键。",
    cases: [
      ["红,蓝", "红"],
      ["猫,狗", "猫"],
    ],
    bug: (x: string) => {
      const [a, b] = x.split(","),
        m = { [String({})]: a };
      m[String({})] = b;
      return m[String({})];
    },
    fix: (x: string) => {
      const [a, b] = x.split(","),
        k = {};
      return new Map([
        [k, a],
        [{}, b],
      ]).get(k);
    },
  },
  {
    // 37
    name: "双胞胎居然不同",
    category: 5,
    tag: "Set 去重",
    description: "按同名去重并统计人数。",
    why: "Set 对对象按引用去重，内容相同的两个对象仍是两项。",
    repair: "对姓名字符串去重。",
    cases: [
      ["甲,甲,乙", "2"],
      ["甲,乙", "2"],
    ],
    bug: (x: string) => new Set(x.split(",").map((name) => ({ name }))).size,
    fix: (x: string) => new Set(x.split(",")).size,
  },
  {
    // 38
    name: "隐形的数组项",
    category: 5,
    tag: "稀疏数组",
    description: "给每个逗号分隔的项目编号，从 1 开始。",
    why: "Array(n) 只设置长度，map 跳过空槽。",
    repair: "用 Array.from 逐个创建编号。",
    cases: [
      ["a,b,c", "1,2,3"],
      ["a", "1"],
    ],
    bug: (x: string) => Array(x.split(",").length).map((_, i) => i + 1),
    fix: (x: string) => Array.from(x.split(","), (_, i) => i + 1),
  },
  {
    // 39
    name: "丢失的收藏夹",
    category: 5,
    tag: "JSON.stringify",
    description: "把去重后的标签保存成 JSON 数组。",
    why: "Set 的成员不会作为可枚举属性被序列化。",
    repair: "先展开为数组再编码。",
    cases: [
      ["a,b,a", '["a","b"]'],
      ["猫", '["猫"]'],
    ],
    bug: (x: string) => JSON.stringify(new Set(x.split(","))),
    fix: (x: string) => JSON.stringify([...new Set(x.split(","))]),
  },
  {
    // 40
    name: "无法寄出的巨款",
    category: 5,
    tag: "BigInt",
    description: "把大整数编码成 JSON 字符串。",
    why: "默认 JSON 编码器遇到 BigInt 会抛异常。",
    repair: "约定以十进制字符串传输。",
    cases: [
      ["9007199254740993", '"9007199254740993"'],
      ["42", '"42"'],
    ],
    bug: (x: string) => JSON.stringify(BigInt(x)),
    fix: (x: string) => JSON.stringify(String(BigInt(x))),
  },
  {
    // 41
    name: "空白的更新单",
    category: 5,
    tag: "undefined",
    description: "输入清空指令或昵称，生成 JSON 更新单。",
    why: "值为 undefined 的对象属性会被 JSON 忽略。",
    repair: "用约定好的 null 明确表示清空。",
    cases: [
      ["清空", '{"name":null}'],
      ["小黄", '{"name":"小黄"}'],
    ],
    bug: (x: string) => JSON.stringify({ name: x === "清空" ? undefined : x }),
    fix: (x: string) => JSON.stringify({ name: x === "清空" ? null : x }),
  },
  {
    // 42
    name: "一只猫两个字",
    category: 6,
    tag: "UTF-16",
    description: "按用户眼中的字符统计长度。",
    why: "length 数的是 UTF-16 码元，表情可能由多个码元组成。",
    repair: "用 Intl.Segmenter 按字素簇分段。",
    cases: [
      ["🐱", "1"],
      ["你好", "2"],
    ],
    bug: (x: string) => x.length,
    fix: (x: string) => Array.from(new Intl.Segmenter().segment(x)).length,
  },
  {
    // 43
    name: "被拆散的一家人",
    category: 6,
    tag: "字素簇",
    description: "截取昵称的第一个可见字符。",
    why: "按码点拆分仍会打断零宽连接符组成的家庭表情。",
    repair: "按字素簇取第一段。",
    cases: [
      ["👨‍👩‍👧‍👦家", "👨‍👩‍👧‍👦"],
      ["猫咪", "猫"],
    ],
    bug: (x: string) => Array.from(x)[0],
    fix: (x: string) => Array.from(new Intl.Segmenter().segment(x))[0]?.segment,
  },
  {
    // 44
    name: "倒着读的表情",
    category: 6,
    tag: "代理对",
    description: "反转包含单码点表情的文字。",
    why: "split 空串会拆开代理对，反转后产生孤立码元。",
    repair: "先按码点展开，对组合表情则要进一步使用字素分段。",
    cases: [
      ["A😀", "😀A"],
      ["ab", "ba"],
    ],
    bug: (x: string) => x.split("").reverse().join(""),
    fix: (x: string) => Array.from(x).reverse().join(""),
  },
  {
    // 45
    name: "同名不同人",
    category: 6,
    tag: "Unicode NFC",
    description: "判断名字是否等于 café。",
    why: "重音既能独立组合，也能使用预组合字符。",
    repair: "比较前统一为 NFC 形式。",
    cases: [
      ["café", "true"],
      ["cafe", "false"],
    ],
    bug: (x: string) => x === "café",
    fix: (x: string) => x.normalize("NFC") === "café",
  },
  {
    // 46
    name: "全角优惠码",
    category: 6,
    tag: "Unicode NFKC",
    description: "验证优惠码是否等于 A1。",
    why: "全角字母和半角字母的码点不同。",
    repair: "允许兼容字符的场景中先用 NFKC 归一化。",
    cases: [
      ["Ａ１", "true"],
      ["B2", "false"],
    ],
    bug: (x: string) => x === "A1",
    fix: (x: string) => x.normalize("NFKC") === "A1",
  },
  {
    // 47
    name: "土耳其的字母 I",
    category: 6,
    tag: "本地化大小写",
    description: "把土耳其语转为小写。",
    why: "默认大小写映射不区分土耳其语的点和无点 I。",
    repair: "显式使用 tr 区域规则。",
    cases: [
      ["I", "ı"],
      ["ABC", "abc"],
    ],
    bug: (x: string) => x.toLowerCase(),
    fix: (x: string) => x.toLocaleLowerCase("tr"),
  },
  {
    // 48
    name: "装不下的昵称",
    category: 6,
    tag: "UTF-8",
    description: "测量文本占用的 UTF-8 字节数。",
    why: "字符串长度不是编码后的字节数。",
    repair: "先用 TextEncoder 编码，再读字节长度。",
    cases: [
      ["汉A", "4"],
      ["abc", "3"],
    ],
    bug: (x: string) => x.length,
    fix: (x: string) => new TextEncoder().encode(x).byteLength,
  },
  {
    // 49
    name: "只换了一只猫",
    category: 6,
    tag: "replaceAll",
    description: "把所有猫换成狗。",
    why: "字符串模式的 replace 只匹配第一次。",
    repair: "使用 replaceAll 处理全部匹配项。",
    cases: [
      ["猫和猫", "狗和狗"],
      ["猫", "狗"],
    ],
    bug: (x: string) => x.replace("猫", "狗"),
    fix: (x: string) => x.replaceAll("猫", "狗"),
  },
  {
    // 50
    name: "忽明忽暗的正则",
    category: 6,
    tag: "RegExp.lastIndex",
    description: "连续两次检查是否含数字。",
    why: "带 g 的正则会记住上次匹配结束位置。",
    repair: "独立检测不需要全局标志。",
    cases: [
      ["a1", "true,true"],
      ["ab", "false,false"],
    ],
    bug: (x: string) => {
      const r = /\d/g;
      return [r.test(x), r.test(x)];
    },
    fix: (x: string) => {
      const r = /\d/;
      return [r.test(x), r.test(x)];
    },
  },
  {
    // 51
    name: "点号变万能",
    category: 6,
    tag: "正则转义",
    description: "检查文件名是否以 .png 结尾。",
    why: "正则中的点号默认匹配任意非换行字符。",
    repair: "转义点号以匹配字面量。",
    cases: [
      ["xapng", "false"],
      ["x.png", "true"],
    ],
    bug: (x: string) => /.png$/.test(x),
    fix: (x: string) => /\.png$/.test(x),
  },
  {
    // 52
    name: "消失的中文名",
    category: 6,
    tag: "Unicode 属性",
    description: "检查是否只含各语言字母。",
    why: "正则里的反斜杠 w 无法覆盖汉字，还会接受下划线。",
    repair: "用 Unicode 的 Letter 属性匹配字母。",
    cases: [
      ["小王", "true"],
      ["abc", "true"],
    ],
    bug: (x: string) => /^\w+$/.test(x),
    fix: (x: string) => /^\p{L}+$/u.test(x),
  },
  {
    // 53
    name: "贪吃的括号",
    category: 6,
    tag: "贪婪匹配",
    description: "抽取第一对方括号里的内容。",
    why: "贪婪匹配会一直吃到最后一个右括号。",
    repair: "用否定字符集在第一个右括号前停止。",
    cases: [
      ["[甲][乙]", "甲"],
      ["[丙]", "丙"],
    ],
    bug: (x: string) => /\[(.*)\]/.exec(x)?.[1],
    fix: (x: string) => /\[([^\]]*)\]/.exec(x)?.[1],
  },
  {
    // 54
    name: "美元符号失踪",
    category: 6,
    tag: "替换模板",
    description: "把占位符 X 换成原样文本。",
    why: "替换串中的 $& 代表完整匹配内容。",
    repair: "用函数返回文本，绕开替换模板语法。",
    cases: [
      ["$&", "$&"],
      ["abc", "abc"],
    ],
    bug: (x: string) => "X".replace("X", x),
    fix: (x: string) => "X".replace("X", () => x),
  },
  {
    // 55
    name: "虚胖的单词数",
    category: 6,
    tag: "空白分割",
    description: "统计以空白分隔的单词数。",
    why: "逐个空格切分会生成空字符串。",
    repair: "统计连续非空白片段。",
    cases: [
      ["a  b", "2"],
      ["a b", "2"],
    ],
    bug: (x: string) => x.split(" ").length,
    fix: (x: string) => x.match(/\S+/g)?.length ?? 0,
  },
  {
    // 56
    name: "消失的扩展名",
    category: 6,
    tag: "文件路径",
    description: "获取最后一个点后的文件类型。",
    why: "按第一个点切分，版本号会冒充扩展名。",
    repair: "找最后一个点并排除无扩展名和单点隐藏文件。",
    cases: [
      ["a.v2.png", "png"],
      ["notes.txt", "txt"],
    ],
    bug: (x: string) => x.split(".")[1],
    fix: (x: string) =>
      x.lastIndexOf(".") > 0 ? x.slice(x.lastIndexOf(".") + 1) : "",
  },
  {
    // 57
    name: "排序混入第十章",
    category: 6,
    tag: "自然排序",
    description: "按文件名中的章节号排序。",
    why: "普通字符串按字符比较，10 会排在 2 前。",
    repair: "开启 Collator 的数字比较选项。",
    cases: [
      ["ch2,ch10", "ch2,ch10"],
      ["ch3,ch1", "ch1,ch3"],
    ],
    bug: (x: string) => x.split(",").sort(),
    fix: (x: string) =>
      x.split(",").sort(new Intl.Collator("en", { numeric: true }).compare),
  },
  {
    // 58
    name: "不存在的闰日",
    category: 3,
    tag: "Excel 1900",
    description: "判断公历年份是否有 2 月 29 日。",
    why: "简化模拟 Excel 保留的 1900 闰年兼容问题。只看能否被 4 整除会误判世纪年。",
    repair: "世纪年必须被 400 整除才是闰年。",
    cases: [
      ["1900", "false"],
      ["2000", "true"],
    ],
    bug: (x: string) => +x % 4 === 0,
    fix: (x: string) => +x % 4 === 0 && (+x % 100 !== 0 || +x % 400 === 0),
  },
  {
    // 59
    name: "零月出生",
    category: 3,
    tag: "getUTCMonth",
    description: "从 ISO 日期读取月份。",
    why: "月份 API 从零计数，展示时差一个月。",
    repair: "给月份索引加一。",
    cases: [
      ["2024-01-02", "1"],
      ["2024-12-31", "12"],
    ],
    bug: (x: string) => new Date(x).getUTCMonth(),
    fix: (x: string) => new Date(x).getUTCMonth() + 1,
  },
  {
    // 60
    name: "今天是星期几号",
    category: 3,
    tag: "getUTCDay",
    description: "读取日期中的几号。",
    why: "Day 方法返回星期，Date 方法才是日号。",
    repair: "使用 getUTCDate 读取月内日期。",
    cases: [
      ["2024-01-15", "15"],
      ["2024-02-29", "29"],
    ],
    bug: (x: string) => new Date(x).getUTCDay(),
    fix: (x: string) => new Date(x).getUTCDate(),
  },
  {
    // 61
    name: "一月直接到三月",
    category: 3,
    tag: "月末溢出",
    description: "把账单日期顺延一个月，超出则取月末。",
    why: "设置月份时保留 31 日，二月放不下就滚到三月。",
    repair: "从下月一号出发，按该月末日限制日号。",
    cases: [
      ["2024-01-31", "2024-02-29"],
      ["2023-05-10", "2023-06-10"],
    ],
    bug: (x: string) => {
      const d = new Date(x);
      d.setUTCMonth(d.getUTCMonth() + 1);
      return d.toISOString().slice(0, 10);
    },
    fix: (x: string) => {
      const d = new Date(x),
        n = d.getUTCDate();
      d.setUTCMonth(d.getUTCMonth() + 2, 0);
      d.setUTCDate(Math.min(n, d.getUTCDate()));
      return d.toISOString().slice(0, 10);
    },
  },
  {
    // 62
    name: "回到 1970",
    category: 3,
    tag: "时间戳单位",
    description: "把 Unix 秒数转成 UTC 日期。",
    why: "Date 的数字参数以毫秒计。",
    repair: "把秒转换成毫秒再构造日期。",
    cases: [
      ["1704067200", "2024-01-01"],
      ["0", "1970-01-01"],
    ],
    bug: (x: string) => new Date(+x).toISOString().slice(0, 10),
    fix: (x: string) => new Date(+x * 1000).toISOString().slice(0, 10),
  },
  {
    // 63
    name: "2038 年倒带",
    category: 3,
    tag: "Unix 2038",
    description: "把 Unix 秒数存进有符号整数后读取年份。",
    why: "32 位有符号秒数越过上限后会翻转成负数。",
    repair: "在本例中直接保留 Number 秒数，避免位运算。",
    cases: [
      ["2147483648", "2038"],
      ["0", "1970"],
    ],
    bug: (x: string) => new Date((+x | 0) * 1000).getUTCFullYear(),
    fix: (x: string) => new Date(+x * 1000).getUTCFullYear(),
  },
  {
    // 64
    name: "二月三十也通过",
    category: 3,
    tag: "日期校验",
    description: "检查 YYYY-MM-DD 是否确实存在。",
    why: "日期解析器会把部分越界日期归一化。",
    repair: "转回 ISO 日期后与原文核对。",
    cases: [
      ["2023-02-29", "false"],
      ["2024-02-29", "true"],
    ],
    bug: (x: string) => Number.isFinite(Date.parse(x)),
    fix: (x: string) =>
      Number.isFinite(Date.parse(x)) &&
      new Date(x).toISOString().slice(0, 10) === x,
  },
  {
    // 65
    name: "失踪的 1900 年",
    category: 3,
    tag: "getYear",
    description: "读取 UTC 公历年份。",
    why: "旧式年份偏移规则以 1900 为起点。",
    repair: "直接取完整年份，不再减去基准年。",
    cases: [
      ["2025-06-01", "2025"],
      ["1999-12-31", "1999"],
    ],
    bug: (x: string) => new Date(x).getUTCFullYear() - 1900,
    fix: (x: string) => new Date(x).getUTCFullYear(),
  },
  {
    // 66
    name: "被偷走的一小时",
    category: 3,
    tag: "夏令时 DST",
    description: "计算两个带偏移量的本地午夜相差几个日历日，用逗号隔开。",
    why: "春季调表时相邻午夜可能只隔 23 小时。",
    repair: "只比较两个本地日期标签对应的 UTC 日序号。",
    cases: [
      ["2024-03-10T00:00-05:00,2024-03-11T00:00-04:00", "1"],
      ["2024-04-01,2024-04-03", "2"],
    ],
    bug: (x: string) => {
      const [a, b] = x.split(",").map(Date.parse);
      return Math.floor((b - a) / 86400000);
    },
    fix: (x: string) => {
      const [a, b] = x.split(",").map((v) => Date.parse(v.slice(0, 10)));
      return (b - a) / 86400000;
    },
  },
  {
    // 67
    name: "一天以上的秒表",
    category: 3,
    tag: "时长格式化",
    description: "将累计秒数换算成完整小时数。",
    why: "时钟的小时字段在 24 小时后归零。",
    repair: "累计时间用秒数做整除。",
    cases: [
      ["90000", "25"],
      ["7200", "2"],
    ],
    bug: (x: string) => new Date(+x * 1000).getUTCHours(),
    fix: (x: string) => Math.floor(+x / 3600),
  },
  {
    // 68
    name: "过期的最后一秒",
    category: 3,
    tag: "区间边界",
    description: "从第 60 秒开始失效，输入已经过的秒数。",
    why: "严格大于漏掉了边界时刻。",
    repair: "到达截止值时即判过期。",
    cases: [
      ["60", "true"],
      ["59", "false"],
    ],
    bug: (x: string) => +x > 60,
    fix: (x: string) => +x >= 60,
  },
  {
    // 69
    name: "古人穿越近代",
    category: 3,
    tag: "Date.UTC",
    description: "生成公元年份对应的元旦，输入 1 至 9999。",
    why: "Date.UTC 把 0 至 99 的年份映射到 1900 年代。",
    repair: "用 setUTCFullYear 指定完整年份。",
    cases: [
      ["42", "0042-01-01"],
      ["2024", "2024-01-01"],
    ],
    bug: (x: string) => new Date(Date.UTC(+x, 0, 1)).toISOString().slice(0, 10),
    fix: (x: string) => {
      const d = new Date(0);
      d.setUTCFullYear(+x);
      return d.toISOString().slice(0, 10);
    },
  },
  {
    // 70
    name: "加号变空格",
    category: 7,
    tag: "URLSearchParams",
    description: "把搜索词放入查询参数再读回。",
    why: "拼接查询串会让加号按空格解析。",
    repair: "将原始值作为独立参数传入。",
    cases: [
      ["C++", "C++"],
      ["JS", "JS"],
    ],
    bug: (x: string) => new URLSearchParams("q=" + x).get("q"),
    fix: (x: string) => new URLSearchParams({ q: x }).get("q"),
  },
  {
    // 71
    name: "标签只剩一个",
    category: 7,
    tag: "重复参数",
    description: "读取查询串中全部 tag。",
    why: "get 只返回第一个匹配值。",
    repair: "用 getAll 接收同名参数。",
    cases: [
      ["tag=猫&tag=狗", "猫,狗"],
      ["tag=树", "树"],
    ],
    bug: (x: string) => new URLSearchParams(x).get("tag"),
    fix: (x: string) => new URLSearchParams(x).getAll("tag"),
  },
  {
    // 72
    name: "多转了一圈",
    category: 7,
    tag: "双重编码",
    description: "把参数编码后按标准解析一次。",
    why: "先手动转义，再交给参数编码器会重复转义百分号。",
    repair: "只让参数编码器执行一次编码。",
    cases: [
      ["a b", "a b"],
      ["abc", "abc"],
    ],
    bug: (x: string) =>
      new URLSearchParams(
        new URLSearchParams({ q: encodeURIComponent(x) }).toString(),
      ).get("q"),
    fix: (x: string) =>
      new URLSearchParams(new URLSearchParams({ q: x }).toString()).get("q"),
  },
  {
    // 73
    name: "斜线拆包",
    category: 7,
    tag: "路径编码",
    description: "把名称作为单个 URL 路径段。",
    why: "encodeURI 会保留斜线等 URL 分隔符。",
    repair: "对单独的名称使用 encodeURIComponent。",
    cases: [
      ["a/b", "a%2Fb"],
      ["abc", "abc"],
    ],
    bug: (x: string) => encodeURI(x),
    fix: (x: string) => encodeURIComponent(x),
  },
  {
    // 74
    name: "被覆盖的目录",
    category: 7,
    tag: "相对路径",
    description: "在指定的站内目录下拼接 item。",
    why: "没有结尾斜杠的基址会被视为文件地址。",
    repair: "先确保目录以斜杠结束。",
    cases: [
      ["/shop", "/shop/item"],
      ["/app/", "/app/item"],
    ],
    bug: (x: string) => new URL("item", "https://example.org" + x).pathname,
    fix: (x: string) =>
      new URL("item", "https://example.org" + x.replace(/\/?$/, "/")).pathname,
  },
  {
    // 75
    name: "假装成功的 404",
    category: 7,
    tag: "Fetch Response.ok",
    description: "输入 HTTP 响应状态码判断请求成功。",
    why: "收到 HTTP 错误响应也可能正常兑现 fetch Promise。",
    repair: "检查 Response.ok 对应的 2xx 状态范围。",
    cases: [
      ["404", "false"],
      ["201", "true"],
    ],
    bug: (x: string) => Boolean(new Response(null, { status: +x })),
    fix: (x: string) => new Response(null, { status: +x }).ok,
  },
  {
    // 76
    name: "空响应也读 JSON",
    category: 7,
    tag: "HTTP 204",
    description: "输入状态码，读取模拟 JSON 响应。",
    why: "204 没有正文，直接解析空串会抛异常。",
    repair: "在解析前单独处理无内容状态。",
    cases: [
      ["204", "无内容"],
      ["200", "ok"],
    ],
    bug: (x: string) => JSON.parse(+x === 204 ? "" : '"ok"'),
    fix: (x: string) => (+x === 204 ? "无内容" : JSON.parse('"ok"')),
  },
  {
    // 77
    name: "失踪的请求头",
    category: 7,
    tag: "Headers",
    description: "用给定名称读取 Content-Type。",
    why: "普通对象按键名大小写精确查找，HTTP 头名称不区分大小写。",
    repair: "使用 Headers 的标准查询接口。",
    cases: [
      ["content-type", "text/plain"],
      ["Content-Type", "text/plain"],
    ],
    bug: (x: string) =>
      (({ "Content-Type": "text/plain" }) as Record<string, string>)[x],
    fix: (x: string) => new Headers({ "Content-Type": "text/plain" }).get(x),
  },
  {
    // 78
    name: "乱码明信片",
    category: 7,
    tag: "Base64",
    description: "把 Unicode 短文编码成 Base64。",
    why: "btoa 接收的是单字节二进制字符串。",
    repair: "先转成 UTF-8 字节，再编码。",
    cases: [
      ["中", "5Lit"],
      ["abc", "YWJj"],
    ],
    bug: (x: string) => btoa(x),
    fix: (x: string) =>
      btoa(String.fromCharCode(...new TextEncoder().encode(x))),
  },
  {
    // 79
    name: "被切碎的饼干",
    category: 7,
    tag: "Cookie",
    description: "读取键值对中等号后的完整值。",
    why: "按所有等号切分会截断含填充符的值。",
    repair: "只在第一个等号处切开。",
    cases: [
      ["id=YQ==", "YQ=="],
      ["key=a", "a"],
    ],
    bug: (x: string) => x.split("=")[1],
    fix: (x: string) => x.slice(x.indexOf("=") + 1),
  },
  {
    // 80
    name: "陌生的井号",
    category: 7,
    tag: "URL hash",
    description: "读取地址中的查询参数 q。",
    why: "自己按问号切分会把片段标识也算进参数。",
    repair: "让 URL 解析器先分离片段和查询。",
    cases: [
      ["/p?q=cat#top", "cat"],
      ["/p?q=dog", "dog"],
    ],
    bug: (x: string) => new URLSearchParams(x.split("?")[1]).get("q"),
    fix: (x: string) => new URL(x, "https://example.org").searchParams.get("q"),
  },
  {
    // 81
    name: "失去顺序的版本号",
    category: 7,
    tag: "版本比较",
    description: "比较两个三段式纯数字版本，前者是否更新。",
    why: "字典序会把 10 排在 9 前面。",
    repair: "按数字段比较，示例仅处理标准三段版本。",
    cases: [
      ["1.10.0,1.9.0", "true"],
      ["1.0.0,2.0.0", "false"],
    ],
    bug: (x: string) => {
      const [a, b] = x.split(",");
      return a > b;
    },
    fix: (x: string) => {
      const [a, b] = x.split(",");
      return a.localeCompare(b, "en", { numeric: true }) > 0;
    },
  },
  {
    // 82
    name: "最后一班回调",
    category: 2,
    tag: "闭包 var",
    description: "依次登记名字，稍后执行回调点名。",
    why: "所有闭包共享同一个循环变量，执行时下标已经到达末尾。",
    repair: "用 let 为每次迭代保留独立绑定。",
    cases: [
      ["甲,乙,丙", "甲,乙,丙"],
      ["a", "a"],
    ],
    bug: async (x: string) => {
      const a = x.split(","),
        jobs = [];
      for (var i = 0; i < a.length; i++) jobs.push(() => a[i]);
      return jobs.map((f) => f());
    },
    fix: async (x: string) => {
      const a = x.split(","),
        jobs = [];
      for (let i = 0; i < a.length; i++) jobs.push(() => a[i]);
      return jobs.map((f) => f());
    },
  },
  {
    // 83
    name: "提前散会",
    category: 2,
    tag: "async forEach",
    description: "等待所有成员异步签到，再统计人数。",
    why: "forEach 不会等待异步回调返回的 Promise。",
    repair: "收集任务后用 Promise.all 等待。",
    cases: [
      ["A,B,C", "3"],
      ["甲", "1"],
    ],
    bug: async (x: string) => {
      let n = 0;
      x.split(",").forEach(async () => {
        await Promise.resolve();
        n++;
      });
      return n;
    },
    fix: async (x: string) => {
      let n = 0;
      await Promise.all(
        x.split(",").map(async () => {
          await Promise.resolve();
          n++;
        }),
      );
      return n;
    },
  },
  {
    // 84
    name: "承诺的数组",
    category: 2,
    tag: "async map",
    description: "把逗号分隔的数字异步翻倍。",
    why: "异步 map 返回一组 Promise，直接展示会看到对象描述。",
    repair: "等待数组中所有结果兑现。",
    cases: [
      ["2,4", "4,8"],
      ["1", "2"],
    ],
    bug: async (x: string) => x.split(",").map(async (v) => +v * 2),
    fix: async (x: string) =>
      await Promise.all(x.split(",").map(async (v) => +v * 2)),
  },
  {
    // 85
    name: "全军覆没",
    category: 2,
    tag: "Promise.all",
    description: "统计成功任务，输入 ok 或 err 列表。",
    why: "任意一个拒绝都会让聚合 Promise 拒绝，成功项无法从聚合结果获得。",
    repair: "用 allSettled 分别统计每个任务的状态。",
    cases: [
      ["ok,err,ok", "2"],
      ["ok", "1"],
    ],
    bug: async (x: string) =>
      (
        await Promise.all(
          x
            .split(",")
            .map((v) =>
              v === "err" ? Promise.reject(Error("失败")) : Promise.resolve(v),
            ),
        )
      ).length,
    fix: async (x: string) =>
      (
        await Promise.allSettled(
          x
            .split(",")
            .map((v) =>
              v === "err" ? Promise.reject(Error("失败")) : Promise.resolve(v),
            ),
        )
      ).filter((r) => r.status === "fulfilled").length,
  },
  {
    // 86
    name: "跑得快却输了",
    category: 2,
    tag: "Promise.race",
    description: "按完成顺序输入候选结果，err 表示失败，取首个成功项。",
    why: "race 会接受最先落定的结果，即使它是失败。",
    repair: "用 any 等待第一个成功兑现的结果。",
    cases: [
      ["err,B", "B"],
      ["A,B", "A"],
    ],
    bug: async (x: string) =>
      await Promise.race(
        x
          .split(",")
          .map((v) =>
            v === "err" ? Promise.reject(Error("失败")) : Promise.resolve(v),
          ),
      ),
    fix: async (x: string) =>
      await Promise.any(
        x
          .split(",")
          .map((v) =>
            v === "err" ? Promise.reject(Error("失败")) : Promise.resolve(v),
          ),
      ),
  },
  {
    // 87
    name: "失踪的返回值",
    category: 2,
    tag: "then 链",
    description: "把任务结果加上感叹号传给下一步。",
    why: "花括号形式的回调没有显式返回值，下一步收到 undefined。",
    repair: "把转换结果 return 给后续任务。",
    cases: [
      ["完成", "完成!"],
      ["ok", "ok!"],
    ],
    bug: async (x: string) =>
      await Promise.resolve(x).then((v) => {
        v + "!";
      }),
    fix: async (x: string) => await Promise.resolve(x).then((v) => v + "!"),
  },
  {
    // 88
    name: "逃跑的异常",
    category: 2,
    tag: "return await",
    description: "在 try 内返回拒绝的异步操作并尝试恢复。",
    why: "直接返回拒绝的 Promise 时，当前 try 已经退出。",
    repair: "在 try 内 await，让拒绝进入当前 catch。",
    cases: [
      ["离线", "恢复离线"],
      ["超时", "恢复超时"],
    ],
    bug: async (x: string) => {
      try {
        return Promise.reject(Error(x));
      } catch {
        return "恢复" + x;
      }
    },
    fix: async (x: string) => {
      try {
        return await Promise.reject(Error(x));
      } catch {
        return "恢复" + x;
      }
    },
  },
  {
    // 89
    name: "清理工抢话",
    category: 2,
    tag: "finally",
    description: "完成清理后保留原任务结果。",
    why: "finally 中的 return 会覆盖 try 的返回。",
    repair: "在 finally 里仅释放资源。",
    cases: [
      ["已保存", "已保存"],
      ["完成", "完成"],
    ],
    bug: async (x: string) => {
      try {
        return x;
      } finally {
        return "已清理";
      }
    },
    fix: async (x: string) => {
      const cache = new Set([x]);
      try {
        return x;
      } finally {
        cache.clear();
      }
    },
  },
  {
    // 90
    name: "漏算的点赞",
    category: 2,
    tag: "并发写入",
    description: "为每个名字并发增加一次点赞。",
    why: "多个任务在等待前都读到同一个值，再把各自计算的旧值写回。",
    repair: "在本例的单线程中，等待结束后再同步读改写。",
    cases: [
      ["甲,乙,丙", "3"],
      ["甲", "1"],
    ],
    bug: async (x: string) => {
      let n = 0;
      await Promise.all(
        x.split(",").map(async () => {
          const old = n;
          await Promise.resolve();
          n = old + 1;
        }),
      );
      return n;
    },
    fix: async (x: string) => {
      let n = 0;
      await Promise.all(
        x.split(",").map(async () => {
          await Promise.resolve();
          n++;
        }),
      );
      return n;
    },
  },
  {
    // 91
    name: "异步筛网漏水",
    category: 2,
    tag: "async filter",
    description: "异步判断哪些数字大于 2。",
    why: "filter 将 Promise 对象视为真值，即使内部最终为假。",
    repair: "先等待判定结果，再按相同下标过滤。",
    cases: [
      ["1,3,4", "3,4"],
      ["5", "5"],
    ],
    bug: async (x: string) => x.split(",").filter(async (v) => +v > 2),
    fix: async (x: string) => {
      const a = x.split(","),
        ok = await Promise.all(a.map(async (v) => +v > 2));
      return a.filter((_, i) => ok[i]);
    },
  },
  {
    // 92
    name: "连点三次只加一",
    category: 4,
    tag: "React 状态快照",
    description: "模拟从指定分数开始，同一批次加三次。",
    why: "同一次渲染读到的是同一份状态快照，替换操作重复写入旧值加一。",
    repair: "按顺序把前一次更新的结果传给更新函数。",
    cases: [
      ["0", "3"],
      ["5", "8"],
    ],
    bug: (x: string) => [1, 2, 3].reduce(() => +x + 1, +x),
    fix: (x: string) => [1, 2, 3].reduce((prev) => prev + 1, +x),
  },
  {
    // 93
    name: "按钮偷偷提交",
    category: 4,
    tag: "button type",
    description: "输入按钮文案，判断是否会默认提交表单（1 为会）。",
    why: "表单内的普通 button 默认会提交。",
    repair: "非提交操作应显式设置 type 为 button。",
    cases: [
      ["预览", "0"],
      ["取消", "0"],
    ],
    bug: (x: string) => {
      const f = document.createElement("form"),
        b = document.createElement("button");
      b.textContent = x;
      f.append(b);
      return Number(String(b.type) === "submit");
    },
    fix: (x: string) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = x;
      return Number(String(b.type) === "submit");
    },
  },
  {
    // 94
    name: "关不掉的禁用",
    category: 4,
    tag: "布尔属性",
    description: "输入 true 或 false 设置按钮禁用状态。",
    why: "HTML 布尔属性只关心是否存在，字符串 false 仍会启用禁用状态。",
    repair: "用 DOM 布尔属性设置状态。",
    cases: [
      ["false", "false"],
      ["true", "true"],
    ],
    bug: (x: string) => {
      const b = document.createElement("button");
      b.setAttribute("disabled", x);
      return b.disabled;
    },
    fix: (x: string) => {
      const b = document.createElement("button");
      b.disabled = x === "true";
      return b.disabled;
    },
  },
  {
    // 95
    name: "幽灵监听器",
    category: 4,
    tag: "removeEventListener",
    description: "解绑后发送一次事件，检查是否还有消息。",
    why: "新建箭头函数和注册时的函数不是同一引用。",
    repair: "保留回调引用，用相同引用解绑。",
    cases: [
      ["叮", "安静"],
      ["响铃", "安静"],
    ],
    bug: (x: string) => {
      const t = new EventTarget();
      let s = "安静";
      t.addEventListener("ping", () => (s = x));
      t.removeEventListener("ping", () => (s = x));
      t.dispatchEvent(new Event("ping"));
      return s;
    },
    fix: (x: string) => {
      const t = new EventTarget();
      let s = "安静";
      const fn = () => (s = x);
      t.addEventListener("ping", fn);
      t.removeEventListener("ping", fn);
      t.dispatchEvent(new Event("ping"));
      return s;
    },
  },
  {
    // 96
    name: "点击一次响两次",
    category: 4,
    tag: "事件冒泡",
    description: "点击内层按钮，外层不应收到消息。",
    why: "事件会从目标向祖先传播，触发两个监听器。",
    repair: "在独立内层操作处阻止冒泡。",
    cases: [
      ["收藏", "收藏"],
      ["删除", "删除"],
    ],
    bug: (x: string) => {
      const d = document.createElement("div"),
        b = document.createElement("button");
      d.append(b);
      let s = "";
      d.onclick = () => (s += "外层");
      b.onclick = () => (s += x);
      b.click();
      return s;
    },
    fix: (x: string) => {
      const d = document.createElement("div"),
        b = document.createElement("button");
      d.append(b);
      let s = "";
      d.onclick = () => (s += "外层");
      b.onclick = (e) => {
        e.stopPropagation();
        s += x;
      };
      b.click();
      return s;
    },
  },
  {
    // 97
    name: "点图标没反应",
    category: 4,
    tag: "currentTarget",
    description: "点击按钮内的图标，读取按钮名称。",
    why: "target 指向最深的点击目标，图标没有按钮名称。",
    repair: "在同步监听器中使用 currentTarget 读取绑定元素。",
    cases: [
      ["下载", "下载"],
      ["分享", "分享"],
    ],
    bug: (x: string) => {
      const b = document.createElement("button"),
        i = document.createElement("i");
      b.append(i);
      b.name = x;
      let s = "";
      b.onclick = (e) => (s = (e.target as HTMLButtonElement).name);
      i.click();
      return s;
    },
    fix: (x: string) => {
      const b = document.createElement("button"),
        i = document.createElement("i");
      b.append(i);
      b.name = x;
      let s = "";
      b.onclick = (e) => (s = (e.currentTarget as HTMLButtonElement).name);
      i.click();
      return s;
    },
  },
  {
    // 98
    name: "勾选框在撒谎",
    category: 4,
    tag: "checked",
    description: "输入 true 或 false 设置当前勾选值。",
    why: "checked 内容属性记录默认状态，用户修改后可能与当前值不同。",
    repair: "读取实时 checked 属性。",
    cases: [
      ["true", "true"],
      ["false", "false"],
    ],
    bug: (x: string) => {
      const b = document.createElement("input");
      b.type = "checkbox";
      b.checked = x === "true";
      return b.hasAttribute("checked");
    },
    fix: (x: string) => {
      const b = document.createElement("input");
      b.type = "checkbox";
      b.checked = x === "true";
      return b.checked;
    },
  },
  {
    // 99
    name: "键盘连发",
    category: 4,
    tag: "KeyboardEvent.repeat",
    description: "输入按键序列，down 为首击，repeat 为长按。",
    why: "按住按键会产生重复 keydown，单次操作被多次触发。",
    repair: "忽略带 repeat 标志的键盘事件。",
    cases: [
      ["down,repeat,repeat", "1"],
      ["down,down", "2"],
    ],
    bug: (x: string) => x.split(",").length,
    fix: (x: string) =>
      x
        .split(",")
        .map((v) => new KeyboardEvent("keydown", { repeat: v === "repeat" }))
        .filter((e) => !e.repeat).length,
  },
  {
    // 100
    name: "过时的输入框",
    category: 4,
    tag: "input.value",
    description: "把输入内容从旧值改成新值，再读回。",
    why: "value 内容属性保存初始值，实时编辑会修改 DOM 属性。",
    repair: "用输入元素的 value 读取当前内容。",
    cases: [
      ["新值", "新值"],
      ["Alice", "Alice"],
    ],
    bug: (x: string) => {
      const el = document.createElement("input");
      el.defaultValue = "旧值";
      el.value = x;
      return el.getAttribute("value");
    },
    fix: (x: string) => {
      const el = document.createElement("input");
      el.defaultValue = "旧值";
      el.value = x;
      return el.value;
    },
  },
  {
    // 101
    name: "飞错轨道的探测器",
    category: 8,
    tag: "火星气候轨道器",
    description: "输入磅力秒，换算为牛顿秒，保留三位小数。",
    why: "NASA 的任务报告指出英制与公制换算遗漏。本模型仅演示接口两端单位不一致。",
    repair: "在入口换算冲量并注明单位，每磅力秒约为 4.44822 牛顿秒。",
    cases: [
      ["10", "44.482"],
      ["1", "4.448"],
    ],
    bug: (x: string) => (+x).toFixed(3),
    fix: (x: string) => (+x * 4.44822161526).toFixed(3),
  },
  {
    // 102
    name: "千年虫",
    category: 8,
    tag: "Y2K",
    description: "存入四位年份后读回完整年份。",
    why: "只保留最后两位并固定补 19，会把 2000 读作 1900。",
    repair: "存储和传递完整年份。",
    cases: [
      ["2000", "2000"],
      ["1999", "1999"],
    ],
    bug: (x: string) => "19" + x.slice(-2),
    fix: (x: string) => x,
  },
  {
    // 103
    name: "电梯停在门外",
    category: 8,
    tag: "二分查找",
    description: "在已排序的 1,3,5,7 中搜索给定数字。",
    why: "闭区间相遇时还有一个候选，严格小于会漏查它。",
    repair: "闭区间循环条件要包含相等。",
    cases: [
      ["7", "true"],
      ["3", "true"],
    ],
    bug: (x: string) => {
      const a = [1, 3, 5, 7];
      let l = 0,
        r = a.length - 1;
      while (l < r) {
        const m = (l + r) >> 1;
        if (a[m] === +x) return true;
        if (a[m] < +x) l = m + 1;
        else r = m - 1;
      }
      return false;
    },
    fix: (x: string) => {
      const a = [1, 3, 5, 7];
      let l = 0,
        r = a.length - 1;
      while (l <= r) {
        const m = (l + r) >> 1;
        if (a[m] === +x) return true;
        if (a[m] < +x) l = m + 1;
        else r = m - 1;
      }
      return false;
    },
  },
  {
    // 104
    name: "背包重复领奖",
    category: 8,
    tag: "动态规划",
    description: "背包容量为 4，只有一件重 2 的物品，输入其价值。",
    why: "正序更新会读到本轮刚更新的状态，同一件物品能被装两遍。",
    repair: "零一背包按容量倒序更新，只读上一轮状态。",
    cases: [
      ["10", "10"],
      ["0", "0"],
    ],
    bug: (x: string) => {
      const d = [0, 0, 0, 0, 0];
      for (let i = 2; i <= 4; i++) d[i] = Math.max(d[i], d[i - 2] + +x);
      return d[4];
    },
    fix: (x: string) => {
      const d = [0, 0, 0, 0, 0];
      for (let i = 4; i >= 2; i--) d[i] = Math.max(d[i], d[i - 2] + +x);
      return d[4];
    },
  },
  {
    // 105
    name: "最高气温零度",
    category: 8,
    tag: "极值初始化",
    description: "从非空温度列表找最高值。",
    why: "用零作为最高值起点时，所有负数都会被忽略。",
    repair: "从负无穷开始比较，或使用第一条记录。",
    cases: [
      ["-8,-3,-5", "-3"],
      ["1,4", "4"],
    ],
    bug: (x: string) => Math.max(0, ...x.split(",").map(Number)),
    fix: (x: string) => Math.max(...x.split(",").map(Number)),
  },
  {
    // 106
    name: "最后一个窗口",
    category: 8,
    tag: "滑动窗口",
    description: "在数字列表中找和最大的相邻两项，返回和。",
    why: "最后一个合法起点是长度减二，循环上限漏掉了它。",
    repair: "用下一项存在作为继续条件。",
    cases: [
      ["1,2,8", "10"],
      ["9,2,1", "11"],
    ],
    bug: (x: string) => {
      const a = x.split(",").map(Number);
      let m = -Infinity;
      for (let i = 0; i < a.length - 2; i++) m = Math.max(m, a[i] + a[i + 1]);
      return m;
    },
    fix: (x: string) => {
      const a = x.split(",").map(Number);
      let m = -Infinity;
      for (let i = 0; i + 1 < a.length; i++) m = Math.max(m, a[i] + a[i + 1]);
      return m;
    },
  },
  {
    // 107
    name: "斐波那契错一位",
    category: 8,
    tag: "递推初值",
    description: "输入 0 到 70 的整数，求从 0 开始的第 n 项。",
    why: "两个初值都设为 1 会使序列整体前移。",
    repair: "按 F(0)=0 和 F(1)=1 初始化。",
    cases: [
      ["6", "8"],
      ["0", "0"],
    ],
    bug: (x: string) => {
      let a = 1,
        b = 1;
      for (let i = 0; i < Math.min(+x, 70); i++) [a, b] = [b, a + b];
      return a;
    },
    fix: (x: string) => {
      let a = 0,
        b = 1;
      for (let i = 0; i < Math.min(+x, 70); i++) [a, b] = [b, a + b];
      return a;
    },
  },
  {
    // 108
    name: "越界的卡片",
    category: 9,
    tag: "CSS box-sizing",
    description: "输入目标宽度 50 至 500 像素，测量加上内边距后的卡片。",
    why: "默认 content-box 的宽度不包含左右各 10 像素内边距。",
    repair: "使用 border-box 把内边距纳入宽度。",
    cases: [
      ["200", "200"],
      ["120", "120"],
    ],
    bug: (x: string) => measure(x, "padding:10px"),
    fix: (x: string) => measure(x, "padding:10px;box-sizing:border-box"),
  },
  {
    // 109
    name: "挤不动的列",
    category: 9,
    tag: "Flex min-width",
    description:
      "给 100 像素宽的弹性容器放入指定宽度的固定内容，测量外层子项。",
    why: "弹性子项默认的最小宽度可能由内容撑开。",
    repair: "允许子项缩到 0，并在内部处理溢出。",
    cases: [
      ["240", "100"],
      ["80", "80"],
    ],
    bug: (x: string) => measure(x, "", "flex"),
    fix: (x: string) => measure(x, "min-width:0;overflow:hidden", "flex"),
  },
  {
    // 110
    name: "不听话的行内盒",
    category: 9,
    tag: "display inline",
    description: "设置一个空 span 的宽度并读回。",
    why: "普通非替换行内元素不会按 width 属性设置宽度。",
    repair: "使用 inline-block 建立可调整大小的行内盒。",
    cases: [
      ["95", "95"],
      ["44", "44"],
    ],
    bug: (x: string) => measure(x, "display:inline"),
    fix: (x: string) => measure(x, "display:inline-block"),
  },
  {
    // 111
    name: "宽度丢了单位",
    category: 9,
    tag: "CSS 单位",
    description: "给宽 100 的父元素内的块设置像素宽度。",
    why: "非零长度没有单位时，浏览器丢弃这条声明，块会填满父级。",
    repair: "写入带 px 的合法长度。",
    cases: [
      ["75", "75"],
      ["100", "100"],
    ],
    bug: (x: string) => measure(x, "", "unit"),
    fix: (x: string) => measure(x, ""),
  },
  {
    // 112
    name: "透明的占位者",
    category: 9,
    tag: "visibility",
    description: "隐藏指定宽度的元素，并检查它是否还占空间。",
    why: "visibility 只隐藏绘制，布局盒仍在。",
    repair: "需要移出布局时使用 display:none。",
    cases: [
      ["120", "0"],
      ["40", "0"],
    ],
    bug: (x: string) => measure(x, "visibility:hidden"),
    fix: (x: string) => measure(x, "display:none"),
  },
  {
    // 113
    name: "变身后的尺寸",
    category: 9,
    tag: "transform",
    description: "对指定宽度的元素放大两倍，测量视觉宽度。",
    why: "offsetWidth 返回布局尺寸，没有计入变换。",
    repair: "用 getBoundingClientRect 读取变换后的矩形。",
    cases: [
      ["80", "160"],
      ["140", "280"],
    ],
    bug: (x: string) => measure(x, "transform:scale(2)"),
    fix: (x: string) => measure(x, "transform:scale(2)", "visual"),
  },
  {
    // 114
    name: "被压扁的头像",
    category: 9,
    tag: "flex-shrink",
    description: "在 100 像素宽的弹性容器中保持头像宽度不变。",
    why: "弹性子项默认允许收缩，空间不足时宽度会改变。",
    repair: "禁止固定尺寸头像收缩，并为剩余内容规划空间。",
    cases: [
      ["140", "140"],
      ["60", "60"],
    ],
    bug: (x: string) => measure(x, "", "shrink"),
    fix: (x: string) => measure(x, "flex-shrink:0", "shrink"),
  },
  {
    // 115
    name: "数不清的空行",
    category: 10,
    tag: "SQL COUNT",
    description: "统计 JSON 数组中的总行数，允许空值。",
    why: "COUNT(列) 跳过值为 NULL 的行。",
    repair: "需要全部行数时使用 COUNT(*)。",
    cases: [
      ["[1,null,2]", "3"],
      ["[1]", "1"],
    ],
    bug: (x: string) =>
      (JSON.parse(x) as unknown[]).filter((v) => v != null).length,
    fix: (x: string) => JSON.parse(x).length,
  },
  {
    // 116
    name: "黑名单里的空洞",
    category: 10,
    tag: "SQL NOT IN",
    description: "检查数字 3 是否不在黑名单，忽略空项。",
    why: "NOT IN 遇到 NULL 且没有匹配值时结果为未知，WHERE 不会选中该行。",
    repair: "改用相关 NOT EXISTS 比较实际命中的记录。",
    cases: [
      ["[1,null]", "true"],
      ["[3,4]", "false"],
    ],
    bug: (x: string) => {
      const a = JSON.parse(x);
      return !a.includes(null) && !a.includes(3);
    },
    fix: (x: string) => !JSON.parse(x).includes(3),
  },
  {
    // 117
    name: "无人下单的顾客",
    category: 10,
    tag: "SQL LEFT JOIN",
    description: "输入每位顾客的订单数，统计包括零订单在内的顾客数。",
    why: "把右表必有值的条件放在 WHERE，会剔除左连接生成的空行。",
    repair: "在 ON 中限定订单，再按顾客统计。",
    cases: [
      ["0,2,3", "3"],
      ["1,1", "2"],
    ],
    bug: (x: string) => x.split(",").filter((v) => +v > 0).length,
    fix: (x: string) => x.split(",").length,
  },
  {
    // 118
    name: "翻倍的营收",
    category: 10,
    tag: "SQL JOIN",
    description: "输入每张百元订单的明细条数，求订单总额。",
    why: "一对多连接复制了订单表上的金额，逐行相加造成重复计费。",
    repair: "先按订单主键汇总，每单金额只算一次。",
    cases: [
      ["2,3", "200"],
      ["1,1", "200"],
    ],
    bug: (x: string) => x.split(",").reduce((s, n) => s + 100 * Number(n), 0),
    fix: (x: string) => x.split(",").length * 100,
  },
  {
    // 119
    name: "没有销售的月份",
    category: 10,
    tag: "SQL SUM",
    description: "汇总 JSON 数字数组，空月份显示零。",
    why: "没有输入行时 SUM 返回 NULL。",
    repair: "用 COALESCE(SUM(amount), 0) 提供业务默认值。",
    cases: [
      ["[]", "0"],
      ["[1,4]", "5"],
    ],
    bug: (x: string) => {
      const a = JSON.parse(x) as number[];
      return a.length ? a.reduce((s, v) => s + v, 0) : null;
    },
    fix: (x: string) => (JSON.parse(x) as number[]).reduce((s, v) => s + v, 0),
  },
  {
    // 120
    name: "凭空消失的流水",
    category: 10,
    tag: "SQL UNION",
    description: "合并两店的交易金额，统计所有流水笔数。",
    why: "UNION 对投影后的整行去重，相同金额的不同交易可能合并。",
    repair: "需要保留全部记录时使用 UNION ALL。",
    cases: [
      ["20,30;20", "3"],
      ["10;15", "2"],
    ],
    bug: (x: string) => new Set(x.split(";").flatMap((v) => v.split(","))).size,
    fix: (x: string) => x.split(";").flatMap((v) => v.split(",")).length,
  },
  {
    // 121
    name: "排不到的第一页",
    category: 10,
    tag: "SQL OFFSET",
    description: "每页 10 行，输入从 1 开始的页码，求跳过行数。",
    why: "直接用页码乘以页大小，跳过了第一页。",
    repair: "先把页码转换成从零开始的索引。",
    cases: [
      ["1", "0"],
      ["3", "20"],
    ],
    bug: (x: string) => +x * 10,
    fix: (x: string) => (+x - 1) * 10,
  },
  {
    // 122
    name: "自带历史的购物篮",
    category: 11,
    tag: "Python 可变默认参数",
    description: "每次调用添加一种商品，查看最后一只新篮子。",
    why: "Python 函数的默认列表在定义时创建，多次调用共享同一个对象。",
    repair: "用 None 表示未传列表，在调用时新建列表。",
    cases: [
      ["茶,咖啡", "咖啡"],
      ["水", "水"],
    ],
    bug: (x: string) => {
      const shared: string[] = [];
      return x
        .split(",")
        .map((v) => {
          shared.push(v);
          return shared;
        })
        .at(-1);
    },
    fix: (x: string) =>
      x
        .split(",")
        .map((v) => [v])
        .at(-1),
  },
  {
    // 123
    name: "结尾少了一对",
    category: 11,
    tag: "Python zip",
    description: "配对两列逗号分隔的数据，长度不同时报告错误。",
    why: "普通 zip 在最短输入耗尽时停止，剩余数据被静默丢弃。",
    repair: "Python 3.10 起可用 strict=True 要求等长。",
    cases: [
      ["a,b;1", "长度不符"],
      ["a,b;1,2", "2"],
    ],
    bug: (x: string) =>
      Math.min(...x.split(";").map((s) => s.split(",").length)),
    fix: (x: string) => {
      const [a, b] = x.split(";").map((s) => s.split(",").length);
      return a === b ? a : "长度不符";
    },
  },
  {
    // 124
    name: "文件名被削短",
    category: 11,
    tag: "Python rstrip",
    description: "只删除文件名末尾的 .txt。",
    why: "rstrip 把参数当作字符集合，会继续删除名字末尾的 t 和 x。",
    repair: "使用 removesuffix 匹配完整后缀。",
    cases: [
      ["text.txt", "text"],
      ["abc.txt", "abc"],
    ],
    bug: (x: string) => x.replace(/[.txt]+$/, ""),
    fix: (x: string) => x.replace(/\.txt$/, ""),
  },
  {
    // 125
    name: "排完序只剩空",
    category: 11,
    tag: "Python list.sort",
    description: "获取升序排列的整数列表。",
    why: "list.sort 原地排序，返回 None。把返回值赋给变量会丢掉结果引用。",
    repair: "用 sorted 返回新列表，或先原地排序再读取原列表。",
    cases: [
      ["3,1,2", "1,2,3"],
      ["8,2", "2,8"],
    ],
    bug: (x: string) => {
      const a = x.split(",").map(Number);
      a.sort((a, b) => a - b);
      return "None";
    },
    fix: (x: string) =>
      x
        .split(",")
        .map(Number)
        .sort((a, b) => a - b),
  },
  {
    // 126
    name: "陌生的同名字符串",
    category: 11,
    tag: "Java String",
    description: "比较两个独立创建的字符串内容。",
    why: "Java 中引用类型的双等号比较是否为同一对象。",
    repair: "使用 equals 比较字符串内容，需要处理空值时可以用 Objects.equals。",
    cases: [
      ["猫,猫", "true"],
      ["猫,狗", "false"],
    ],
    bug: (x: string) => {
      const [a, b] = x.split(",").map((s) => new String(s));
      return a === b;
    },
    fix: (x: string) => {
      const [a, b] = x.split(",");
      return a === b;
    },
  },
  {
    // 127
    name: "不够一半就归零",
    category: 11,
    tag: "Java 整数除法",
    description: "输入两个逗号分隔的整数，求精确到小数的商。",
    why: "两个 int 相除先截断，即使接收变量是 double 也无法恢复精度。",
    repair: "在除法之前把操作数转为 double。",
    cases: [
      ["1,2", "0.5"],
      ["6,3", "2"],
    ],
    bug: (x: string) => {
      const [a, b] = x.split(",").map(Number);
      return Math.trunc(a / b);
    },
    fix: (x: string) => {
      const [a, b] = x.split(",").map(Number);
      return a / b;
    },
  },
  {
    // 128
    name: "永不为负的库存",
    category: 11,
    tag: "C 无符号回绕",
    description: "用 8 位无符号数存储库存，卖出 1 件后最低为零。",
    why: "零减一再转换成 uint8_t 会绕回 255。",
    repair: "先判断库存是否足够，再扣减。",
    cases: [
      ["0", "0"],
      ["5", "4"],
    ],
    bug: (x: string) => new Uint8Array([+x - 1])[0],
    fix: (x: string) => (+x > 0 ? +x - 1 : 0),
  },
];
function measure(x: string, style: string, mode = "") {
  const width = Number(x);
  if (!Number.isFinite(width) || width < 0 || width > 10000)
    throw Error("请输入 0 到 10000 的宽度");
  const host = document.createElement("div"),
    box = document.createElement("span");
  host.style.cssText =
    "position:fixed;visibility:hidden;left:-20000px;width:100px;display:" +
    (mode === "flex" || mode === "shrink" ? "flex" : "block");
  box.style.cssText = "display:block;box-sizing:content-box;" + style;
  const target = mode === "flex" ? document.createElement("div") : box;
  if (target !== box) box.append(target);
  target.style.width = String(width) + (mode === "unit" ? "" : "px");
  host.append(box);
  document.body.append(host);
  try {
    return mode === "visual"
      ? box.getBoundingClientRect().width
      : box.offsetWidth;
  } finally {
    host.remove();
  }
}
