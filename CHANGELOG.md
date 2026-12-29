# 更新日志

[前往下载](https://github.com/SidneyArt/SparkCrate-Releases/releases/latest) · [返回使用说明](./README.md)

## [v0.2.33](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.33)

### 在 Photoshop 里看图、编辑和保存

- 修复了 Windows 版 Photoshop 面板打开后只显示灰色的问题。已安装旧面板的用户可从头像进入「应用设置 → 桌面插件」，在 Adobe Photoshop 卡片上点「更新面板」，然后重新启动 Photoshop。
- 面板默认展示大图网格。可按文件夹浏览，输入名称、标签或图层名筛选，也可切回列表。Windows 面板支持调节缩略图大小，点放大镜可以先预览，点图片直接打开临时副本。
- 打开文档后，底部才显示保存操作。选择「另存到项目」可指定目录和文件名，确认覆盖时保留旧版本。
- 修复了部分 Photoshop 保存操作无法触发同步的问题。勾选同步后，请等面板显示「已同步」再关闭文档。若过早关闭最后一个文档，重新打开 Windows 面板可找回仍在本机的未同步副本。

### Browse and edit images in Photoshop

- Fixed a blank grey panel in Photoshop for Windows. If you already installed the panel, open your avatar menu, choose App settings → Desktop plugins, click Update panel on the Adobe Photoshop card and restart Photoshop.
- Browse folders in a thumbnail gallery, filter by name, tag or layer as you type, or switch to the list. On Windows, adjust thumbnail size, preview an image with the magnifier or click the image to open a temporary copy.
- Save controls appear when a document is open. Use Save as to choose a folder and file name. Replacing a file keeps a backup.
- Fixed missed saves in some Photoshop sessions. If you opt in to sync, wait for “Synced” before closing a document. If you close the last document too soon, reopen the Windows panel to recover any unsynced copy still on disk.

## [v0.2.32](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.32)

### 浏览资产库路径和切换工作区布局

- 资产库顶部可以后退和前进，也可按 Alt+← 和 Alt+→。切换目录、收藏和最近添加后，能回到刚刚浏览的位置。
- 路径栏用斜杠分隔各级目录，当前文件夹加粗。点击上级文件夹可直接跳转，点击当前文件夹可在左侧目录中定位。窄窗口中可从「…」查看省略的层级。
- 打开项目后，点击左下角头像，选择「管理工作区布局」。可以直接在浮窗里保存或切换布局。原来左上角的布局图标已移除，之前保存的布局仍可使用。
- 「加载」与「保存」现在上下对齐。自定义布局旁的垃圾桶用于删除，删除和同名覆盖都需要确认。按 Esc 可以取消。
- 首次打开互动模板时，优先载入预览页，其余素材继续在后台索引。

### Navigate the asset library and switch workspace layouts

- Use Back and Forward in the asset library or press Alt+← and Alt+→. Return to your previous scroll position in folders, Favorites and Recently added.
- Slashes separate folders in the path. The current folder appears in bold. Click a parent to go there or the current folder to reveal it in the sidebar. Open “…” to reach hidden folders in a narrow pane.
- Open a project, click your avatar in the bottom-left corner and choose Manage workspace layouts. Save or switch layouts in a dialog without leaving your project. The old top-left button is gone. Your saved layouts are still available.
- Load and Save now line up. Use the trash icon to remove a custom layout. You can confirm a deletion or overwrite in the same row, or press Esc to cancel.
- When you first open an interactive template, its preview page loads first while other assets continue indexing.

## [v0.2.31](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.31)

### 从头像进入设置，直接下载更新

- 点击左下角头像即可进入应用设置、外观设置、主机配置或检查更新。菜单底部显示账户信息，点击即可管理账户。
- 有新版时，点头像上方的箭头就会在后台下载。下载中可查看进度或取消，校验完成后再点同一位置重启更新。未保存的工作仍会受到保护。
- 在「应用设置 → 桌面插件」点击「安装到 Photoshop」，重新打开 Photoshop，选择「窗口 → 扩展（旧版）→ SparkCrate」。也可从安装指南使用 Creative Cloud 安装。两种方式都无需开发工具。保存后立即关闭文档时，面板会保留尚未同步的改动供你重新打开。
- Chrome 网页采集可以直接定位扩展文件夹。首次使用仍需在 Chrome 的扩展程序页开启开发者模式并加载扩展。安装与当前项目的访问权限分开控制。

### Settings under your avatar and quicker updates

- Click the bottom-left avatar for app settings, appearance, host settings and updates. Manage your account from the bottom of the menu.
- When a new version is available, click the arrow above your avatar to download in the background. Click during a download to check progress or cancel it. Once verified, click again to restart. Unsaved work is still protected.
- Open App settings → Desktop plugins and choose Install in Photoshop. Restart Photoshop and open Window → Extensions (Legacy) → SparkCrate. A Creative Cloud installer is also available in the setup guide. No developer tools are required. If you close a document immediately after saving it, the panel lets you reopen unsynced edits.
- Chrome setup now selects the extension folder for you. To finish, enable Developer mode and load the extension on Chrome’s Extensions page. Project access is controlled separately.

## [v0.2.30](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.30)

### 保存工作区布局，简化本机工具接入

- 点左上角标志下的「管理工作区布局」，给当前排列取名保存。可随时恢复分栏、标签和侧栏宽度。切换布局保留打开的文档、终端和制作草稿。
- 在分层编辑与其他面板之间切换时保留撤销记录，隐藏后释放空闲的图层渲染缓存。
- 在「应用设置 → 桌面插件」打开 Chrome 或 Photoshop 开关，插件会找到当前项目，无需复制连接码。已用过 1.0 版插件的用户，请移除旧版，再从「打开插件目录」提供的位置加载新版一次。Photoshop 面板仍在试用。
- 在「应用设置 → 常规」开启命令行。安装版会尝试注册 sparkcrate 命令，新开终端运行 sparkcrate status 即可查看当前项目。默认只读，可直接切换编辑权限。请只在可信的本机账户下启用这些工具。
- 日常使用时收起更新图标。点左下角齿轮即可检查更新。发现新版后，再从左下角下载、查看进度或重启更新。
- 拖动资产库目录栏的右边线即可收成图标栏或重新展开，双击也能切换。顶部路径显示实际文件夹名，较深的路径可从省略号逐级跳转。
- 修复 AI 制作里项目参考图被压成窄条、上下遮挡的问题。横图和竖图都能按比例完整显示。

### Save workspace layouts and connect local tools with a switch

- Choose Manage workspace layouts below the logo to save and restore panel groups, tabs and sidebar widths for each project. Open documents, terminals and AI Studio drafts stay available.
- Switching away from a layered document keeps its undo history and releases idle rendering resources.
- Enable Chrome or Photoshop under App settings → Desktop plugins. The plugin finds the current project automatically. If you used version 1.0, remove the old plugin and load the new one once from Open plugin folder. The Photoshop panel is still experimental.
- Enable the CLI under App settings → General. The installer edition tries to register the sparkcrate command. Run sparkcrate status in a new terminal. Access starts as read-only and you can change editing permission in place. Only enable tools on a trusted local account.
- Check for updates from the bottom-left gear. A shortcut appears when a new version is available. Use it to download, check progress or restart.
- Drag or double-click the library sidebar divider to switch between folders and icons. The path now starts with the actual folder name. Use the ellipsis to jump to a parent in a deep hierarchy.
- AI Studio now shows project references at their original aspect ratio. Thumbnails and filenames no longer overlap.

## [v0.2.29](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.29)

### 从工作区直接更新

- 左下角齿轮上方新增更新按钮。点击检查新版本，下载时可随时查看进度或取消。验证通过后，保存工作再点「立即重启更新」，也可以稍后再装。
- Chrome 网页采集和 Photoshop 资产面板移至「应用设置 → 桌面插件」。看图标选择工具，按「安装指南」逐步加载和配对。Photoshop 面板仍在试用，请先用副本验证。
- 在「应用设置 → 常规」单独开启命令行。先复制连接命令到 PowerShell 运行，再按提示粘贴连接码。编辑权限需要单独开启。
- 打开代码和美术混合的大目录时，可先浏览首批素材。批量索引减少了重复读写，内存紧张时会缩小批次和缓存。工作区重载时跳过重复的启动动画。
- 深色开屏改用工作区的灰色底色，保留标志本身的颜色。
- Windows 安装图标改用白底。升级时修复仍指向旧图标的快捷方式。如需重新创建桌面图标，可在「应用设置 → 常规」恢复。已取消的任务栏固定请在 Windows 中重新固定。

### Update directly from the workspace

- Check for updates above the settings gear at the bottom left. View progress or cancel a download there. After verification, save your work and choose **Restart and update** or come back later.
- Find the Chrome web clipper and Photoshop asset panel under **App settings → Desktop plugins**. Each has its own logo and setup guide. The Photoshop panel is experimental. Try it on a copy first.
- Enable the command line separately under **App settings → General**. Copy the command into PowerShell, run it and paste the code at the prompt. Editing requires a separate opt-in.
- Browse the first assets while large mixed projects are indexing. Batch processing reduces repeated work. Smaller batches and caches help when memory is low. Reloading the workspace skips the repeat launch animation.
- The dark launch screen now matches the workspace background. The logo keeps its original colors.
- The Windows app icon now has a white background. Upgrades repair shortcuts pointing to older icons. Restore the desktop shortcut from **App settings → General**. If a taskbar pin is already missing, pin the running app again in Windows.

## [v0.2.28](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.28)

### 边整理资产，边看代码

- 在「视图」里试试等高行或瀑布流。拖动标签到面板四边继续拆分，拖到中间合并，双击可暂时放大。
- 选择 Unreal、Unity 或 Godot 工程根目录，可只读浏览支持的素材和源码。大目录分批显示，跳过常见引擎缓存。已有 Git 仓库可查看改动和历史。
- 用同格式文件替换素材时，确认后保留原路径，旧稿可从「信息 → 找回备份」下载。
- 在普通 Git 或 SVN 工程中，可以按路径、代码、美术和冲突筛选变更，在预览内用 Ctrl+F 跨页查找。提交包含被筛选隐藏的文件时会先提醒。
- 白板选文件和套用步骤模板时，可以在大目录里搜索素材。保存 Markdown 时会保留当前模式。英文界面导出模型预览图时会保留 PNG 后缀。
- 新建「窗畔晨昏」示例时，工作室会更快显示首帧。修复像素农场切换窄屏时按钮短暂错位的问题。已有项目文件保持原样。
- 在本机项目面板的「＋ → 扩展与命令行」中，可以连接 Chrome 网页采集扩展、Photoshop 试用面板或本机 CLI。Chrome 和 Photoshop 需要手动加载扩展，Photoshop 请先在副本上试用。CLI 默认只浏览和控制界面，编辑需单独开启。

### Organize assets alongside code

- Choose Justified or Masonry in View. Drop a tab along an edge to split again, or in the center to group tabs. Double-click to maximize a panel.
- Open Unreal, Unity or Godot project folders read-only to browse supported artwork and source files. Large folders appear in batches, skipping common engine caches. Existing Git repositories include changes and history.
- Replace a file with another of the same format while keeping its path. Recover the original under Info → Recover backup.
- Filter Git and SVN changes by path, code, art or conflicts. Use Ctrl+F inside a preview to find code across pages. Review a warning before committing files hidden by a filter.
- Search large folders when adding files to a board or reusing a step template. Keep your current mode when saving Markdown. Model preview exports now keep the PNG extension in English.
- New copies of the interior studio render their first frame faster. The pixel farm start button stays aligned when the window narrows. Existing project files are unchanged.
- In a local project, open **+ → Extensions and CLI** for the Chrome web clipper, the experimental Photoshop panel or the local CLI. Load the extensions manually and try Photoshop on a copy first. CLI sessions start with browsing and view controls. Editing requires a separate opt-in.

## [v0.2.27](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.27)

### 打开模板就能找素材

六套新建模板自带标签和离线检索索引。在资产库打开「AI 模式」，试试搜索「港口夜晚的灯光」或「南瓜发芽」，也可以按标签组合筛选。无需先配置模型或等待向量生成。你自己添加或修改的文件仍按原来的搜索设置处理。

### Search the sample projects offline

All six templates now include tags and a local search index. Create a new project from a template, turn on AI mode and try “sleeping cat” or “red scarf”. You can also combine tag filters. Your search settings still apply to files you add or change.

## [v0.2.26](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.26)

### 手机扫码预览 HTML

扫码后可以先核对文件名和来源，再点「开始预览」。支持全屏的浏览器会尝试全屏显示，其他浏览器可以直接在当前页面预览。选择「取消」不会加载作品。

### Preview HTML on your phone

Scan the code and check the filename and source before you tap **Start preview**. The preview requests fullscreen and opens in the current tab if fullscreen is unavailable. Tap **Cancel** to leave the file unopened.

## [v0.2.25](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.25)

### AI 制作同名文件自动编号

在本机项目中选择「保存为新资源」时，如果目录里已有同名文件，SparkCrate 会自动使用下一个可用编号，保留原文件。之前因重名未能入库的成品，可以从制作记录中重新保存，无需再次生成。

资产库的 AI 搜索现在可以分别调整描述、标签和向量相似度对结果排序的影响。

### Automatic numbering for new assets

When you save an AI result as a new asset in a local project, SparkCrate adds the next available number if the name is taken. Existing files stay intact. If a name conflict blocked an earlier save, open the result in your creation history and save it again without regenerating it.

You can also adjust how much descriptions, tags and vector similarity influence the order of AI search results in the asset library.

## [v0.2.24](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.24)

### 在主预览区对比版本

在资源详情中切换列表或缩略图，任选两次提交，或直接对照尚未保存的画面。图片、PSD 和 3D 模型支持并排、叠加和擦拭，文本会标出增删行。点击全屏放大查看，退出后接着编辑。

本机 Git 和 SVN 项目可以预览、对比超过 256 MiB 的历史 PSD。齿轮菜单中的「外观设置」直达主题页面。操作提示悬浮在当前区域底部，画布保持原位。

### Compare revisions in the main preview

Switch between a list and thumbnails in file history. Compare any two revisions or check unsaved edits against a commit. View images, PSD files and 3D models side by side, overlay them or drag a divider. Text comparisons highlight added and removed lines. Expand the preview to fill the window and return to your edits.

Local Git and SVN projects can preview and compare historical PSD files larger than 256 MiB. Appearance opens directly from the gear menu. Feedback floats near the bottom of the active pane without shifting the canvas.

## [v0.2.23](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.23)

### 查看每份文件的提交历史

Git 与 SVN 项目的缩略图右上角显示文件版本。选中文件，在资源详情查看提交、对比内容、另存或恢复。恢复前会先备份。日常保存和纯改名保持原编号，提交内容更改才会递增。

分层编辑器可以直接保存通过检查的 PSD 和 PSB。AI 制作默认保留原稿。会话标签统一了底色，选中项带浅蓝描边。主题切换移到了账号旁的齿轮菜单。

### File history in the asset library

In Git and SVN projects, thumbnails show each file’s version. Select a file to inspect commits, compare, save a copy or restore a revision with a backup. Only committed content changes advance the number.

Save supported PSD and PSB edits directly after verification. AI creation keeps the original by default. Session tabs share a background with a blue outline on the active tab. Theme controls are in the gear menu beside your account.

## [v0.2.22](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.22)

### 项目栏更容易调节

从图标栏向右拉，先停在默认宽度。再往右拉一段，或松开后重新拖动，即可调节宽度。展开后项目和操作靠左排列，头像旁可查看账号信息。主机配置已移到左下角齿轮菜单。

### Easier sidebar resizing

Pull the icon rail to the right to open it at a comfortable width. Pull farther or release and drag again to resize. Projects and controls now align to the left, with account details beside your avatar. Find host settings in the gear menu.

## [v0.2.21](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.21)

### 可收起的项目栏

向右轻拉左侧分隔线即可查看项目名称，继续拖动调整宽度，向左拖回纯图标。双击切换，重新展开时恢复上次宽度。

### 从工作区检查更新

点击左下角齿轮，选择「检查更新」。新版通知支持后台下载，准备就绪后可以自己选择重启时间。「关于」页集中展示版本、更新进度、历史说明和使用教程。

### Adjustable project sidebar

Pull the divider slightly to reveal project names. Keep dragging to resize, or drag left to collapse to icons. Double-click to switch. The sidebar remembers its width.

### Check for updates from the workspace

Choose Check for updates from the settings menu. Download in the background and restart when convenient. About now includes update progress, release history and tutorials.

## [v0.2.20](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.20)

### 在画布上接着改 PSD

选中一个图层或组，或者把它拖进对话，请支持工作区工具的 Agent 删除、移动、改名或调整显隐。调整排版时也可以移动同级图层。查看改动清单，点「应用」后在画布上检查效果。整批修改只进入当前草稿，按一次 Ctrl+Z 即可撤销。

### 本机文件更新

在其他软件里保存画稿后，如果你只在 SparkCrate 中查看或选择了图层，画布会自动更新。已有本地修改时，可以保留当前编辑并导出副本，也可以重新加载文件。

### Edit PSD layers on the canvas

Select a layer or group, or drag it into chat. Agents with workspace tools can delete, move, rename, show or hide it and reposition sibling layers. Review the changes and select Apply to update the draft. Press Ctrl+Z once to undo the batch. The original stays intact.

### Local file updates

The canvas refreshes when another app saves the file and you have only viewed or selected layers. If you have local edits, you can keep editing and export a copy or reload the updated file.

## [v0.2.19](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.19)

### 从其他客户端接着聊

在 Agent 的会话历史里，点搜索框右边的导入按钮，查看当前项目目录下各个 Agent 可导入的会话数。勾选来源后点击「导入会话」，也可以按 Ctrl+Enter。首次打开会话时读取文字记录。已经导入或归档的会话会自动跳过。

支持 Codex 和能列出、读取历史的 ACP 智能体。首次打开时需要能连接原来的执行主机和 Agent。

### 云端邮差

新建模板保留风铃岛黏土手办和打印分件，移除了单独的骨骼练习模型及配套素材。

修复绘本结尾的 3D 手办随窗口变宽或变窄而变形的问题。调整窗口或切换横竖屏时，角色、灯塔和底座保持原比例，并为下方的旋转与缩放控件留出空间。

### Import external threads

Open Agent history and select the import icon next to search. Pick the agents to include, then click Import threads or press Ctrl+Enter. SparkCrate checks the current project folder and skips conversations already in history or the archive. Open a thread to load its text from the original host. Codex and ACP agents that support listing and loading sessions are supported.

### Sky Post

New projects include the clay island and its printable parts. The separate practice rig and its assets have been removed.

The 3D keepsake at the end of the book now keeps its proportions when you resize the window or rotate your screen. Its base stays clear of the controls in the starting view.

## [v0.2.18](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.18)

### 柚光气泡

- 原稿之外，全景、横幅、方图和竖版各增加三份可编辑 PSD。「冰罐特写」把主罐放在左侧，「畅饮瞬间」突出人物，「浪尖主场」让主罐居中。每一版都重新安排了标题和前后景。
- 新建模板项目，在白板上横向比较同尺寸的四版。到「构图变体」打开喜欢的那一版，或从官网单独下载对应的分层稿。已有项目保留原文件。

### 分层画稿

- 在画布上按住可见元素就能拖动。连续拖动时复用未变化的画面，松手后按完整图层重新合成。
- 按 M 拖出矩形，或按 L 沿轮廓勾选，松手闭合。按住 Shift 加选，按住 Alt 减选。Ctrl+J 将选中内容复制到原位置的新图层，Ctrl+C 复制透明图片，Ctrl+D 取消选区。默认取可见合成，想只取一层时先点「单独查看」。
- 套索也能用于蒙版、透明图片导出和 AI 局部修改。

## [v0.2.17](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.17)

### 分层画稿

- 选中图层后，拖角点等比缩放，拖边中点拉伸，拖圆柄旋转。按住 Shift 旋转时，每隔 15° 吸附一次。
- 在「位置与尺寸」里可以翻转、转动 90°、居中或适应画布。图层组可一起移动、等比缩放和旋转。
- 拖动时预览变化。按 Esc 取消，或在松手后撤销整次调整。

### 柚光气泡

- 全景、横幅、方图和竖版保留原有构图。每份 PSD 新增薄荷海风、橘色晚霞和蓝调时刻三组光线，天空和海面映色可以分别编辑。
- 打开白板，横向比较同一画幅的四种天色。新建模板项目即可使用这些文件，已有作品保持原样。

### 云端邮差

- 向前翻和往回翻共用同一条纸页折痕。拖到一半可以放回原页，继续刚才的故事。

## [v0.2.16](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.16)

### 像素农场

- 重绘栗香南瓜从种子到装筐的五张透明素材，统一田间作物、商店图标和收获木筐的画风。
- 秋收图集每格为 128 × 128 像素。更换素材时，可以在图集配置中填写单格尺寸。原来的 24 像素图集仍可使用。
- 从「像素农场」模板新建项目即可使用新版素材。已有项目保留原来的文件和改动。

## [v0.2.15](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.15)

### 大画布和分层文件

- 桌面端打开和编辑大幅 PSD、PSB 时，不再按文件大小、像素总量、图层数或分组深度拒绝文件。查看局部时按需读取，保存分层稿时分块合成，并复用未改动的图层数据。
- 没有内嵌合成图的文件会按图层顺序分批预览。智能命名会分批处理可修改的可见图层，核对完所有名称再交给你确认。

### 素材制作与剪辑

- 白板支持更大的图片、更多切片和更长的序列。制作动画时逐帧处理，按素材尺寸合成。截图批注和跨项目取材也支持更大的原图。
- 剪辑工程可使用更多轨道、片段和关键帧。桌面端导出 GLB 时保留高分辨率贴图。
- 具体可处理的规格取决于文件格式、可用内存、编解码器和所选模型。

## [v0.2.14](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.14)

### 云端邮差

- 打开《给守灯人的信》，从页角拖动纸张。想多看一会儿，就往回拖再松手。中英文都换上了手写字。
- 集齐六枚邮戳，拆开守灯人的回礼。转动风铃岛，点亮灯塔，再轻触阿岚读回信。设备无法显示三维画面时，可以翻看手办的正反面照片。

### 窗畔晨昏

- 点圆几或沙发，近看木纹、釉面和织物。按 9 和 0 也可以切换这两个机位。
- 93 份单体模型各有一张正视、右视和俯视对照图。打开「原画」里的单体索引查尺寸，选取空桌、花瓶、书或咖啡杯。另有 21 份单体设定稿。
- 在 Blender 源稿里，桌面陈设可以分别移动。也可以让已连接 Blender 的 Agent 按物件名称从整屋模型提取一件或一组陈设。

从主页新建模板项目即可体验。原有项目保留自己的文件。

### Sky Post

- Drag a paper corner to turn a page or let it fall back. The picture book now uses handwriting in both languages.
- Collect all six postmarks and unwrap the lighthouse keeper’s gift. Turn the model, tap the tower to light it up and touch Lan for a letter. On devices without 3D support, flip between front and back views.

### Dawn and Dusk by the Window

- Select the table or sofa for a closer look at oak, ceramic glaze and fabric. Keys 9 and 0 open these views.
- Find 93 separate models with matching front, right and top views, a dimension index and 21 design studies. Reuse just the table, vase, book or coffee cup.
- Move each prop independently in the Blender scene. With Blender connected, ask the Agent to extract named objects from the full studio model.

Create a project from Home to try the updated templates. Existing projects keep their files.

## [v0.2.13](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.13)

### 海风来电

- 新建《海风来电》直接打开 39 秒的短片。在第 15 秒，收音机的刻度盘切到海上落日。试试换掉这一镜，保留原来的声音和字幕。
- 12 张分镜对应 12 段用 MiniMax H3 生成的 720p 镜头。同期声、钢琴、弦乐、旁白和手绘图形都能单独取用。
- 六份剪辑都附成片，包括三条 24 秒横版、一条竖版和一条 15 秒短版。从主页新建项目即可使用，不需要部署模型。已有项目保持原样。

### 剪辑工作台

- 从左侧预览素材，选中时间线片段后在右侧修改。轨道默认显示完整片长。点「专注剪辑」铺满工作区，拖动播放器下沿调整时间线。
- 片名和字幕可选手写、行书和西文斜体。文字、角度和位置均可继续编辑。代理预览和导出需要 FFmpeg 和 FFprobe。

### Sea Breeze Calling

- Open a 39-second short on an editable timeline. Swap the shot at 00:15, where the radio dial cuts to the sun.
- Reuse 12 storyboard frames, 12 shots generated with MiniMax H3 at 720p, synchronized audio, music stems, narration and hand-drawn artwork.
- All six edits come with finished films, including three 24-second cuts, a portrait cut and a 15-second spot. Start a new project from Home to see them. No model setup is required. Existing projects keep their files.

### Video editor

- Preview project media on the left and edit selected clips on the right. The timeline opens with the full edit in view. Choose Focus editor or drag the divider below the player to make room.
- Set titles in handwritten Chinese or italic Latin type. Text, angle and position remain editable. Proxy previews and exports use FFmpeg and FFprobe.

## [v0.2.12](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.12)

### 常用模型，跨 Agent 收藏

- 点模型右侧的星标，把常用模型集中到列表顶部。每行保留来源图标，方便区分同名模型。收藏和取消收藏都不会切换当前模型。
- 在同一工作空间和主机下切换项目，可以继续使用这份收藏。

### 从绘本到互动故事

- 《云端邮差》新增《给守灯人的信》。沿着六幅插画帮阿岚送信，收集邮戳，最后可以转动风铃岛手办。中英文都能离线玩。
- 《窗畔晨昏》重新布置海边复式工作室，调整家具、织物、采光和窗外海景。可探索场景、观看运镜，或继续编辑随附的模型与源文件。

### 一罐柚子汽水的三种新拍法

- 《柚光气泡》加入水下、海湾和柚皮三套竖版海报，附分层 PSD、成品和可复用素材。白板上可并排比较三种提案。
- 四语主稿补回了逆光发丝，左右水花的纯白剪影可与水纹分开调整。

### 小屏操作

- 《像素农场》重绘鸡舍和操作面板，田边可直接播种，缺种时可定位到对应商品。
- 《糖果三消》竖屏重新安排小熊、提示和操作区，小屏上也能看清棋盘。

从主页新建模板项目即可取得新版内容。升级保留已有项目和原稿，体验这些示例无需调用模型。

## [v0.2.11](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.11)

### 六套可以接着创作的项目

- 主页放大最近项目和模板封面，按窗口宽度调整列数。保留自定义封面。要体验新素材，请从主页创建一份新项目，已有作品保持原样。
- 《像素农场》加入四季、昼夜和天气变化，调整鸡舍、栅栏、夜灯以及雨停和破晓的过渡。继续种植、养殖、钓鱼和经营小店，或试试《糖果三消》的三关挑战。
- 《云端邮差》可以从六幅分层插画一路看到绘本、动画和风铃岛手办。旋转合模，查看红顶灯塔和礁石台座，还可以取用独立模型、转台视频和打印分件。
- 《柚光气泡》默认打开英文 B3 分层海报。全景、横幅、方图和竖版共用一套素材，支持四种语言。可单独更换主商品，保留人物的饮用动作。
- 在《窗畔晨昏》探索海边工作室，切换光照和机位，取用场景源稿、模型和材质。

### 在项目内剪出一条短片

- 从标签栏的加号打开「剪辑」，或从《海风来电》的完整时间线开始。把素材拖到多轨时间线上，调整镜头、音乐和字幕。保存后可以继续编辑。
- 让 Agent 只替换选定时间段、调整旁白音量或试做新镜头。支持检查、撤销与另存。导出 MP4 或 WAV 需要执行端提供 FFmpeg 和 ffprobe。自动字幕另需本地语音识别工具和模型。

### 预览和交付

- 在资产库查看 PDF、字幕和打印模型。带有作品视角的模型可一键回到初始构图。
- 官网安装包更名为 SparkCrate-Setup-0.2.11.exe。旧版客户端仍可直接更新。
- 本次更新没有新增会员门槛。查看模板成品无需调用生成服务。使用自选模型或计算服务时，费用由相应服务商决定。

## [v0.2.10](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.10)

### 更新 SparkCrate 图标

- 收细标志的三段丝带，保留原来的渐变、字标和尺寸。启动动画、工作区和应用图标使用同一份图形。
- Windows 安装包、桌面及开始菜单快捷方式使用新图标。已有项目、登录状态和设置保持不变。

## [v0.2.9](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.9)

### 白板和 Agent

- 移除输入框里的「放回白板」菜单和加号里的「输出到白板」。选中节点后，Agent 生成的成品会放在来源旁边。没有选中节点时，会使用当前白板。
- 在同一会话继续修改，结果会接到上一版旁边。发出请求后再切换面板或会话，不会改变这次的去向。
- 日常问答留在对话里。需要例外时，可以直接说「只存资产库」「不要连线」或指定白板名称。

## [v0.2.8](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.8)

### 直接编辑源稿

- 「柚光气泡」的横幅、方图和竖版现在各有一份分层 PSD。可以单独替换商品图和修改文字。
- 「云端邮差」提供设定页、明信片和表情稿三份 PSD。在明信片中切换日航、夜航图层，双击文字层修改寄语。
- 移除创作模板专用侧栏、选稿弹窗、资产库提示条和额外的游戏引导浮层。编辑、导出和白板沿用普通项目的操作。
- 「潮汐电台」打开成品试听。选中分轨后右键选择分轨混音。任意项目中的两至八条短音频都可以这样混音。
- 安装更新不会改写已有项目。可从主页新建模板项目获取这些源文件。

## [v0.2.7](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.7)

### 从素材直接做出第一份成品

- 「云端邮差」打开分层稿。写一句寄语，同时看日航与夜航两张明信片，选一张存进成品文件夹。
- 「柚光气泡」换成玻璃瓶静物海报。替换商品或标题，对照朱红和群青两版，一次预览横幅、方图与竖版。
- 「潮汐电台」直接打开四条分轨，边听边调，保存 12 秒或 24 秒的立体声 WAV。在其他项目里也可以多选 2 到 8 条短音频，右键打开分轨混音。
- 三个创作模板不再生成网页入口。需要选稿时再把当前方案放在白板上，并排看图、记下理由。请从主页新建模板体验新版，原有工程的文件保留原样。
- 资产库网格按住 Ctrl 滚动滚轮即可连续调整方形缩略图。跨列时尽量让指针所在素材停在原来的高度。

## [v0.2.6](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.6)

### 资源预览与会话设置

- 长图和透明素材默认显示完整原图。带有序列帧标识的动画仍可自动播放，其他符合切帧条件的图片可以手动切换预览。
- 资源网格随面板宽度调整列数，文件夹和素材使用方形缩略图。
- 在同一项目中，新建会话或切回模型时，恢复上次为该模型选择的推理强度、速度和权限。已有会话保留自己的配置。
- 糖果三消模板为竖屏手机的前置摄像头预留了空间，标题可以完整显示。
- 在应用设置中打开“关于 SparkCrate”，即可查看当前版本、检查软件更新或重新打开新手引导。

## [v0.2.5](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.5)

### 从一份分层稿交付一组作品

- **云端邮差**　新角色海鹦阿岚有独立的飞行原画、三视图和表情稿。切换日航和夜航，改一次名字，同时查看角色设定、明信片和表情稿。
- **柚光气泡**　换上自己的商品和手写标题，在晴海、泳池和日光之间切换。分别调整果切、气泡和浪花，比较横幅、方图和竖版的裁切。
- **对比与交付**　单独放大一张、打包下载三张 PNG，或把整套成图快照放到新白板。另存 PSD 时可以下载手写字体和许可，方便在其他编辑器里继续改字。

### 从主页开始

像素农场排在六套模板首位。两套分层模板随附创作白板和中英文说明，打开白板能查看素材来源，背景提示只连接底图。在远程目录里也可以创建带 PSD 的模板工程。

编辑分层稿期间，其他软件改写了本机原件，目录刷新后仍能导出当前草稿的独立副本。请先导出再关闭编辑页。

在主页新建一份模板即可体验新版。已有工程和改稿不会被更新覆盖。离线也可换图、排版和导出。只有用户主动运行生成任务时才需要模型，第三方服务可能收费。现有功能继续免费开放。

## [v0.2.4](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.4)

### 六套模板，从素材到成品

从主页创建模板项目即可动手，素材和说明都在项目里。现有项目保留原来的文件和修改，想体验新版时，请新建一份模板副本。

### 插画、电商与配乐

- **云端邮差**　打开分层人物卡，分别替换插画、三视图和飞行表情稿，调整角色名与五色色卡。快捷页还可以制作航空明信片、表情条和单幅插画。
- **柚光气泡**　商品、鲜柚、树影和文字独立分层。换图改字后按横幅、方图、竖版排版，导出 PSD 或成图。快捷页可对照日光、泳池和静物布景。
- **潮汐电台**　点波形定位，单听或静音四条分轨，在原曲、旁白底乐和夜航之间切换，导出 24 秒立体声 WAV。

插画和电商模板默认打开 PSD。项目里的 `index.html` 用于独立试稿，两边的编辑互不覆盖。请在关闭快捷页前保存成图。

### 三个可以继续改造的小游戏

- **像素农场**　沿溪流开垦新田，照料作物，卖掉收成后添置果树、鱼池和蜂箱。
- **窗畔晨昏**　摆放物件，和猫互动，切换日光、黄昏与入夜，收起控件看完整房间。
- **糖果三消**　横竖屏都能玩。先拿到 420 分，再收集 9 颗爱心、13 颗星星，连消也计入目标。

六套示例无需配置模型就能使用。现阶段已开放功能继续免费，自选模型产生的费用按服务商规则计算。

## [v0.2.3](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.3)

### 直接编辑分层稿

- 将 PSD 拖进资产库，一份文件一张卡。按图层名查找，修改文字、分组、位置、蒙版和样式，或把单层拖到白板。
- 编辑记录保存在本机。另存 PSD、PSB 或 OpenRaster 副本，或导出 PNG、JPG、WebP。原件保持不变。复杂文档另存前请核对兼容提示。
- 支持读取常用的 PSB、Krita、OpenRaster、GIMP、Aseprite 和 TIFF 文件。图层、单帧、页面与合成预览分别标明。部分特殊图层仍需原软件处理。

### 让 AI 只处理选中的部分

- 选中图层、组或涂抹区域后，可生成变体、提取主体、补全背景或尝试分层生成。默认只发送所选内容，完整可见画面由你选择是否附加。
- 预览后再决定加层、替换、单独入库或放到白板。切换项目或修改源文件不会让旧结果写错位置。

### 两套可继续编辑的 PSD 模板

- 云端邮差可以替换主视觉和三视图，修改角色文案与色卡。柚光气泡可以锁定商品和品牌文字，只换背景，分别交付横幅、方图和竖版海报。
- 已有模板项目仍能打开。图层编辑无需安装 Photoshop，当前已开放的功能继续免费。使用自选模型时，费用按提供方规则计算。

## [v0.2.2](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.2)

### 启动窗口

修复了 Windows 启动动画右上角出现异色矩形的问题。最小化、最大化和关闭按钮下方的背景现在会随动画淡出，再切换到工作区主题。浅色、深色和减少动态效果模式均生效。

## [v0.2.1](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.1)

### 从主页直接开始创作

- 主页集中显示最近项目、打开与新建操作。保留原有三个互动示例，新增三套可以离线编辑的完整项目。
- 云端邮差提供角色主视觉、三视图和配色卡。柚光气泡支持横幅、方图和竖版海报。潮汐电台提供四条原创分轨，可试听、混音并保存双声道 WAV。

### 更短的操作路径

- 从标签栏的加号或图片右键菜单打开 AI 制作。关闭标签后，已提交的任务仍可在制作记录中查看。
- 单选或框选素材后右键，可以复制或移动当前文件到另一项目。重名文件会编号，移动前先核对目标副本。标签和历史版本不会随文件迁移。
- 白板工具栏只保留常用操作。用叠层图标打开素材模板，右键空白处添加文件。设计预研在 Agent 输入框的加号菜单里。

### 安装与更新

- 左上角标志更小，设置中可以检查更新和重新打开新手引导。覆盖安装会刷新桌面和开始菜单的图标。
- 当前已开放功能继续免费使用。使用自行配置的模型和计算服务时，费用按提供方规则计算。

## [v0.2.0](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.2.0)

### Game Sparker 更名为 SparkCrate

- 普通启动直接回到上次成功打开的项目资产库。原项目、收藏、偏好与更新通道沿用原来的位置，安装包与程序文件名保持兼容。
- 每个项目分别管理素材、白板、对话和制作记录。没有游戏工程也能完整整理素材和进行创作。

### 从素材到作品

- 拖入或粘贴文件即可入库。同名素材分别保留，失败文件单独列出。大目录分批读取，首次索引图片更快。导入 GIF 会检查末帧是否完整。
- 项目标签可以超过一百个。更新图片后，旧版的自动标签不再混入新版搜索。
- 从空白、素材、对话或白板进入「AI 制作」。可以只预览多份结果、比较原图、局部修改，再决定另存为资产、加入白板或导出。启用版本管理的项目还可保存为新版本。
- 制作记录保留任务所属项目。切换项目后，结果仍按提交时的选择保存。批量任务可以只重试失败项。白板步骤可保存后复用。

### 取材与交付

- 打开「取材」即可查看有权访问的其他项目。可复制指定版本、仅作 AI 参考，或作为快照放到白板。
- 在桌面端登记一个或多个外部工程，按需打开、定位或解除。交付副本与取回成品都由你发起，不会自动同步工程目录。
- 原有功能继续按原条件免费开放，无需新增会员或激活。自选模型和计算服务仍按提供方规则使用。

## [v0.1.179](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.1.179)

### 在白板上继续迭代素材

- 选中白板里的素材交给 Agent 修改，完成后可在原节点旁对比新旧版本。发送前点击「放回白板」可换一张白板、关闭连线，或让本轮结果只留在会话和资源库。
- 会话中单个成果只占一行。点击文件预览，点击「查看白板」定位。模型的 Blender 原工程和其他导出格式收在同一行的更多菜单中。
- 素材模板带有可直接修改的示例提示词。添加项目文件时可跨多次搜索勾选，一次放入白板。
- 拖动分组标题移动整组，双击标题重命名。在组内空白处拖动可框选节点，也能直接操作组内连线。按 F 聚焦选区，按 Ctrl+G 分组，按 Ctrl+Shift+G 取消分组并保留内容。

## [v0.1.178](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.1.178)

### 在模型列表中直接测试回复

- 打开「设置 → 智能体供应商」，点击已启用模型旁的「测试」即可查看回复用时或失败原因。测试发送一条短消息，可能消耗额度。「检测连接」只读取连接状态和模型信息。
- 模型超时、返回空内容、未切换到所选型号或达到请求限制时，会在对应模型旁提示原因。单次失败不再影响整个供应商的模型列表。
- 改进 Windows 上 CodeBuddy Code 和 DeepSeek Harness 的启动检测。缺少程序时可打开官方安装页，缺少登录时会提示检查账号。
- OpenCode 默认在应用内隔离全局 MCP 服务，减少会话卡住和回复无法结束的情况。可在「连接设置」中恢复加载。Claude Code 增加可选兼容模式，适用于要求系统消息位于开头的模型接口。
- 资源打标与语义搜索可在保存前测试新配置。测试使用示例文字或程序生成的色块，不会上传项目素材。

## [v0.1.177](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.1.177)

### Codex 更新后可以直接重新连接

- 修复 Windows 更新 Codex 后，Game Sparker 仍然尝试启动旧版程序，导致账号和模型列表都无法读取的问题。新建会话、扫描智能体和使用 Codex Image 时也会查找当前安装的版本。
- 如果更新时连接中断，请等 Codex 更新完成，在“设置 → 智能体供应商 → Codex”中点击“重新检测”。已有登录仍然有效时，无需重新绑定。
- 连接失败时，设置页会区分找不到程序、执行权限不足、启动超时和无法读取登录状态，避免将连接异常显示成“尚未绑定 Codex”。
- 修复 Windows 上 Codex Image 已经返回图片，却因为临时目录仍被占用而提示生成失败的问题。

## [v0.1.176](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.1.176)

### 修复 Windows 更新后仍是旧版的问题

- 修复部分 Windows 环境中下载和验证已经完成，应用退出后安装程序却没有启动的问题。
- 如果重启后打开的仍是旧版，更新窗口会说明上次安装未完成，可以直接重试，或从发布页下载安装包。
- 后台下载期间可以继续工作，取消后可以重新下载。选择稍后更新会保留已验证的文件，重启前会提醒你处理未保存的工作。

### 升级方法

- 可以在窗口左下角点击版本号，或从头像菜单打开“软件更新”。更新无需登录 GitHub 或 Game Sparker，也无需安装 GitHub CLI。
- 如果 v0.1.175 点击更新后没有重新启动，或更早的版本找不到更新，请保存工作、退出应用，运行下方的 GameSparker-Setup-0.1.176.exe，无需先卸载。

## [v0.1.175](https://github.com/SidneyArt/SparkCrate-Releases/releases/tag/v0.1.175)

### Windows 更新

- 点击窗口左下角的版本号，或打开头像菜单里的“软件更新”，就能检查更新。新版会在启动时和每两小时静默检查一次。
- 下载前可以看到版本号、安装包大小和更新说明。下载时可以继续工作、取消或重试，完成验证后再选择立即重启或稍后更新。
- 选择稍后更新会保留已验证的安装包。重启前会再次检查安装包，并提醒你处理未保存的工作。

### 从旧版升级

- v0.1.174 及更早版本如果能在应用内找到本次更新，可以直接升级。
- 如果旧版提示无权限或找不到更新，请保存工作、退出应用，下载并运行下方的 GameSparker-Setup-0.1.175.exe，无需先卸载。
- 从本版开始，下载及更新无需登录 GitHub 或 Game Sparker，也无需安装 GitHub CLI。
