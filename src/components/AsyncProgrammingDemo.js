import { Clock, Code, Lightbulb, Link, Phone, Play, Repeat, Rocket, RotateCcw, Terminal, Zap } from 'lucide-react';
import React, { useRef, useState } from 'react';

const AsyncProgrammingDemo = () => {
    const [activeDemo, setActiveDemo] = useState('callback');
    const [isRunning, setIsRunning] = useState(false);
    const [logs, setLogs] = useState([]);
    const [progress, setProgress] = useState(0);
    const timeoutRef = useRef(null);
    const intervalRef = useRef(null);

    const addLog = (message, type = 'info') => {
        const timestamp = new Date().toLocaleTimeString();
        setLogs(prev => [...prev, { message, type, timestamp, id: Date.now() }]);
    };

    const resetDemo = () => {
        setIsRunning(false);
        setLogs([]);
        setProgress(0);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        if (intervalRef.current) clearInterval(intervalRef.current);
    };

    const runCallbackDemo = async () => {
        setIsRunning(true);
        addLog('Bắt đầu demo Callback Pattern', 'start');

        addLog('Gọi API lấy thông tin người dùng...', 'info');

        setTimeout(() => {
            addLog('Nhận được thông tin người dùng: {id: 123, name: "Nguyễn Văn A"}', 'success');
            addLog('Gọi API lấy danh sách bài viết của người dùng...', 'info');

            setTimeout(() => {
                addLog('Nhận được danh sách bài viết: [post1, post2, post3]', 'success');
                addLog('Gọi API lấy chi tiết bài viết đầu tiên...', 'info');

                setTimeout(() => {
                    addLog('Nhận được chi tiết bài viết: "Học lập trình bất đồng bộ"', 'success');
                    addLog('Gọi API lấy bình luận cho bài viết...', 'info');

                    setTimeout(() => {
                        addLog('Nhận được bình luận: ["Hay quá!", "Cảm ơn tác giả"]', 'success');
                        addLog('Hoàn thành tất cả các tác vụ (Callback Hell!)', 'warning');
                        setIsRunning(false);
                    }, 1000);
                }, 1000);
            }, 1000);
        }, 1000);
    };

    const runPromiseDemo = async () => {
        setIsRunning(true);
        addLog('Bắt đầu demo Promise Pattern', 'start');

        const fetchUser = () => {
            addLog('Promise: Đang lấy thông tin người dùng...', 'info');
            return new Promise(resolve => {
                setTimeout(() => {
                    addLog('Promise resolved: Thông tin người dùng', 'success');
                    resolve({ id: 123, name: "Nguyễn Văn A" });
                }, 1000);
            });
        };

        const fetchPosts = (user) => {
            addLog('Promise: Đang lấy danh sách bài viết...', 'info');
            return new Promise(resolve => {
                setTimeout(() => {
                    addLog('Promise resolved: Danh sách bài viết', 'success');
                    resolve(['post1', 'post2', 'post3']);
                }, 1000);
            });
        };

        const fetchComments = (posts) => {
            addLog('Promise: Đang lấy bình luận...', 'info');
            return new Promise(resolve => {
                setTimeout(() => {
                    addLog('Promise resolved: Danh sách bình luận', 'success');
                    resolve(['Hay quá!', 'Cảm ơn tác giả']);
                }, 1000);
            });
        };

        try {
            const user = await fetchUser();
            const posts = await fetchPosts(user);
            const comments = await fetchComments(posts);
            addLog('Promise chain hoàn thành - Code sạch hơn nhiều!', 'success');
        } catch (error) {
            addLog('Lỗi trong Promise chain: ' + error.message, 'error');
        }

        setIsRunning(false);
    };

    const runAsyncAwaitDemo = async () => {
        setIsRunning(true);
        addLog('Bắt đầu demo Async/Await Pattern', 'start');

        const delay = (ms, message) => {
            return new Promise(resolve => {
                setTimeout(() => {
                    addLog(`${message}`, 'success');
                    resolve();
                }, ms);
            });
        };

        try {
            addLog('Async/Await: Bắt đầu tác vụ 1...', 'info');
            await delay(800, 'Tác vụ 1 hoàn thành');

            addLog('Async/Await: Bắt đầu tác vụ 2...', 'info');
            await delay(600, 'Tác vụ 2 hoàn thành');

            addLog('Async/Await: Bắt đầu tác vụ 3...', 'info');
            await delay(400, 'Tác vụ 3 hoàn thành');

            addLog('Async/Await hoàn thành - Code như đồng bộ nhưng chạy bất đồng bộ!', 'success');
        } catch (error) {
            addLog('Lỗi trong Async/Await: ' + error.message, 'error');
        }

        setIsRunning(false);
    };

    const runConcurrentDemo = async () => {
        setIsRunning(true);
        addLog('Bắt đầu demo Concurrent Execution', 'start');

        const createTask = (name, duration) => {
            return new Promise(resolve => {
                addLog(`${name} bắt đầu (${duration}ms)`, 'info');

                let elapsed = 0;
                const interval = setInterval(() => {
                    elapsed += 100;
                    const progress = Math.min((elapsed / duration) * 100, 100);

                    if (elapsed >= duration) {
                        clearInterval(interval);
                        addLog(`${name} hoàn thành!`, 'success');
                        resolve(name);
                    }
                }, 100);
            });
        };

        addLog('Chạy tuần tự (Sequential):', 'info');
        const start1 = Date.now();
        await createTask('Task A', 1000);
        await createTask('Task B', 800);
        await createTask('Task C', 600);
        const sequential = Date.now() - start1;
        addLog(`Thời gian tuần tự: ${sequential}ms`, 'warning');

        addLog('Chạy đồng thời (Concurrent):', 'info');
        const start2 = Date.now();
        await Promise.all([
            createTask('Task X', 1000),
            createTask('Task Y', 800),
            createTask('Task Z', 600)
        ]);
        const concurrent = Date.now() - start2;
        addLog(`Thời gian đồng thời: ${concurrent}ms`, 'success');
        addLog(`Tăng tốc: ${Math.round((sequential / concurrent) * 10) / 10}x`, 'success');

        setIsRunning(false);
    };

    const runDemo = () => {
        resetDemo();
        setTimeout(() => {
            switch (activeDemo) {
                case 'callback': runCallbackDemo(); break;
                case 'promise': runPromiseDemo(); break;
                case 'async': runAsyncAwaitDemo(); break;
                case 'concurrent': runConcurrentDemo(); break;
                default: break;
            }
        }, 100);
    };

    const demoTypes = [
        { id: 'callback', name: 'Callback Pattern', icon: Phone, desc: 'Callback Hell - Vấn đề của callback lồng nhau' },
        { id: 'promise', name: 'Promise Chain', icon: Link, desc: 'Promise giải quyết callback hell' },
        { id: 'async', name: 'Async/Await', icon: Zap, desc: 'Syntax sạch như code đồng bộ' },
        { id: 'concurrent', name: 'Concurrent Tasks', icon: Rocket, desc: 'Chạy đồng thời để tăng hiệu suất' }
    ];

    const codeExamples = {
        callback: `// Callback Hell - Khó đọc và maintain
getUserInfo(userId, function(user) {
  getPosts(user.id, function(posts) {
    getPostDetails(posts[0].id, function(post) {
      getComments(post.id, function(comments) {
        // Quá nhiều callback lồng nhau!
        console.log('Done!');
      });
    });
  });
});`,

        promise: `// Promise Chain - Sạch hơn nhiều
getUserInfo(userId)
  .then(user => getPosts(user.id))
  .then(posts => getPostDetails(posts[0].id))
  .then(post => getComments(post.id))
  .then(comments => console.log('Done!'))
  .catch(error => console.error(error));`,

        async: `// Async/Await - Như code đồng bộ
async function fetchData() {
  try {
    const user = await getUserInfo(userId);
    const posts = await getPosts(user.id);
    const post = await getPostDetails(posts[0].id);
    const comments = await getComments(post.id);
    console.log('Done!');
  } catch (error) {
    console.error(error);
  }
}`,

        concurrent: `// Concurrent Execution
// Tuần tự (chậm)
const result1 = await task1();
const result2 = await task2();
const result3 = await task3();

// Đồng thời (nhanh)
const [result1, result2, result3] = await Promise.all([
  task1(), task2(), task3()
]);`
    };

    const conceptsData = [
        { title: 'Bất đồng bộ', icon: Repeat, desc: 'Code không chặn luồng chính, cho phép thực hiện nhiều tác vụ cùng lúc', color: 'blue' },
        { title: 'Callback', icon: Phone, desc: 'Hàm được truyền vào và gọi lại khi tác vụ hoàn thành', color: 'green' },
        { title: 'Promise', icon: Link, desc: 'Đối tượng đại diện cho kết quả của tác vụ bất đồng bộ', color: 'purple' },
        { title: 'Async/Await', icon: Zap, desc: 'Syntax hiện đại để viết code bất đồng bộ dễ đọc', color: 'orange' }
    ];

    return (
        <div style={styles.container}>
            <div style={styles.wrapper}>
                <div style={styles.header}>
                    <div style={styles.titleWrapper}>
                        <Repeat style={styles.titleIcon} />
                        <h1 style={styles.title}>
                            Mô Phỏng Kỹ Thuật Lập Trình Bất Đồng Bộ
                        </h1>
                    </div>
                    <p style={styles.subtitle}>
                        Khám phá và hiểu rõ các pattern bất đồng bộ trong JavaScript
                    </p>
                </div>

                <div style={styles.demoGrid}>
                    {demoTypes.map((demo) => {
                        const IconComponent = demo.icon;
                        return (
                            <div
                                key={demo.id}
                                style={{
                                    ...styles.demoCard,
                                    ...(activeDemo === demo.id ? styles.demoCardActive : {})
                                }}
                                onClick={() => setActiveDemo(demo.id)}
                            >
                                <div style={styles.demoCardContent}>
                                    <IconComponent style={styles.demoIcon} />
                                    <h3 style={styles.demoCardTitle}>{demo.name}</h3>
                                    <p style={styles.demoCardDesc}>{demo.desc}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div style={styles.controls}>
                    <button
                        onClick={runDemo}
                        disabled={isRunning}
                        style={{
                            ...styles.button,
                            ...(isRunning ? styles.buttonDisabled : styles.buttonPrimary)
                        }}
                    >
                        <Play style={styles.buttonIcon} />
                        {isRunning ? 'Đang chạy...' : 'Chạy Demo'}
                    </button>

                    <button
                        onClick={resetDemo}
                        style={{ ...styles.button, ...styles.buttonSecondary }}
                    >
                        <RotateCcw style={styles.buttonIcon} />
                        Reset
                    </button>
                </div>

                <div style={styles.mainGrid}>
                    <div style={styles.codeSection}>
                        <div style={styles.codeHeader}>
                            <Code style={styles.codeIcon} />
                            <h3 style={styles.codeTitle}>
                                Mã nguồn - {demoTypes.find(d => d.id === activeDemo)?.name}
                            </h3>
                        </div>
                        <pre style={styles.codeBlock}>
                            {codeExamples[activeDemo]}
                        </pre>
                    </div>

                    <div style={styles.logSection}>
                        <div style={styles.logHeader}>
                            <Terminal style={styles.logHeaderIcon} />
                            <h3 style={styles.logTitle}>Nhật ký thực thi</h3>
                            <span style={styles.logCount}>{logs.length} bản ghi</span>
                        </div>

                        <div style={styles.logContainer}>
                            {logs.length === 0 ? (
                                <div style={styles.logEmpty}>
                                    <Clock style={styles.logEmptyIcon} />
                                    <p>Nhấn "Chạy Demo" để bắt đầu</p>
                                </div>
                            ) : (
                                <div style={styles.logEntries}>
                                    {logs.map((log) => (
                                        <div
                                            key={log.id}
                                            style={{
                                                ...styles.logEntry,
                                                ...styles[`logEntry${log.type.charAt(0).toUpperCase() + log.type.slice(1)}`]
                                            }}
                                        >
                                            <div style={styles.logContent}>
                                                <p style={styles.logMessage}>{log.message}</p>
                                                <span style={styles.logTimestamp}>
                                                    {log.timestamp}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div style={styles.conceptsSection}>
                    <div style={styles.conceptsHeader}>
                        <Lightbulb style={styles.conceptsIcon} />
                        <h3 style={styles.conceptsTitle}>Khái niệm chính</h3>
                    </div>

                    <div style={styles.conceptsGrid}>
                        {conceptsData.map((concept, index) => {
                            const IconComponent = concept.icon;
                            return (
                                <div
                                    key={index}
                                    style={{
                                        ...styles.conceptCard,
                                        ...styles[`conceptCard${concept.color.charAt(0).toUpperCase() + concept.color.slice(1)}`]
                                    }}
                                >
                                    <div style={styles.conceptCardHeader}>
                                        <IconComponent style={{
                                            ...styles.conceptCardIcon,
                                            ...styles[`conceptCardIcon${concept.color.charAt(0).toUpperCase() + concept.color.slice(1)}`]
                                        }} />
                                        <h4 style={{
                                            ...styles.conceptCardTitle,
                                            ...styles[`conceptCardTitle${concept.color.charAt(0).toUpperCase() + concept.color.slice(1)}`]
                                        }}>
                                            {concept.title}
                                        </h4>
                                    </div>
                                    <p style={{
                                        ...styles.conceptCardDesc,
                                        ...styles[`conceptCardDesc${concept.color.charAt(0).toUpperCase() + concept.color.slice(1)}`]
                                    }}>
                                        {concept.desc}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%)',
        padding: '18px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif'
    },
    wrapper: {
        maxWidth: '100%',
        margin: '0 auto'
    },
    header: {
        textAlign: 'center',
        marginBottom: '32px'
    },
    titleWrapper: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        marginBottom: '16px'
    },
    titleIcon: {
        width: '32px',
        height: '32px',
        color: '#2563eb'
    },
    title: {
        fontSize: '2.25rem',
        fontWeight: 'bold',
        color: '#111827',
        margin: 0
    },
    subtitle: {
        color: '#6b7280',
        fontSize: '1.125rem',
        margin: 0
    },
    demoGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '16px',
        marginBottom: '32px'
    },
    demoCard: {
        padding: '16px',
        borderRadius: '8px',
        border: '2px solid #e5e7eb',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        backgroundColor: 'white'
    },
    demoCardActive: {
        borderColor: '#3b82f6',
        backgroundColor: '#eff6ff',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    },
    demoCardContent: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center'
    },
    demoIcon: {
        width: '32px',
        height: '32px',
        color: '#2563eb',
        marginBottom: '8px'
    },
    demoCardTitle: {
        fontWeight: '600',
        color: '#111827',
        marginBottom: '4px',
        margin: '0 0 4px 0',
        fontSize: '1rem'
    },
    demoCardDesc: {
        fontSize: '0.875rem',
        color: '#6b7280',
        lineHeight: '1.4',
        margin: 0
    },
    controls: {
        display: 'flex',
        gap: '16px',
        justifyContent: 'center',
        marginBottom: '32px'
    },
    button: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '12px 24px',
        borderRadius: '8px',
        fontWeight: '500',
        transition: 'all 0.2s ease',
        border: 'none',
        cursor: 'pointer',
        fontSize: '1rem',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    },
    buttonPrimary: {
        backgroundColor: '#10b981',
        color: 'white'
    },
    buttonDisabled: {
        backgroundColor: '#d1d5db',
        color: '#9ca3af',
        cursor: 'not-allowed'
    },
    buttonSecondary: {
        backgroundColor: '#6b7280',
        color: 'white'
    },
    buttonIcon: {
        width: '20px',
        height: '20px'
    },
    mainGrid: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '32px',
    },
    codeSection: {
        backgroundColor: '#111827',
        color: '#10b981',
        borderRadius: '8px',
        padding: '24px',
        fontFamily: '"Monaco", "Menlo", "Ubuntu Mono", monospace',
        width: '50%'
    },
    codeHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '16px'
    },
    codeIcon: {
        width: '20px',
        height: '20px',
        color: '#fbbf24'
    },
    codeTitle: {
        color: 'white',
        fontWeight: '600',
        margin: 0,
        fontSize: '1rem'
    },
    codeBlock: {
        fontSize: '0.875rem',
        overflowX: 'auto',
        whiteSpace: 'pre-wrap',
        lineHeight: '1.5',
        color: '#10b981',
        margin: 0
    },
    logSection: {
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden',
        width: '50%'
    },
    logHeader: {
        backgroundColor: '#374151',
        color: 'white',
        padding: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
    },
    logHeaderIcon: {
        width: '20px',
        height: '20px'
    },
    logTitle: {
        fontWeight: '600',
        margin: 0,
        fontSize: '1rem'
    },
    logCount: {
        marginLeft: 'auto',
        fontSize: '0.875rem'
    },
    logContainer: {
        padding: '16px',
        height: '384px',
        overflowY: 'auto'
    },
    logEmpty: {
        textAlign: 'center',
        color: '#9ca3af',
        marginTop: '80px'
    },
    logEmptyIcon: {
        width: '48px',
        height: '48px',
        margin: '0 auto 16px',
        opacity: '0.5',
        color: '#9ca3af'
    },
    logEntries: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
    },
    logEntry: {
        padding: '12px',
        borderRadius: '4px',
        borderLeft: '4px solid',
        animation: 'fadeIn 0.3s ease-in'
    },
    logEntryStart: {
        backgroundColor: '#eff6ff',
        borderLeftColor: '#60a5fa'
    },
    logEntrySuccess: {
        backgroundColor: '#f0fdf4',
        borderLeftColor: '#4ade80'
    },
    logEntryWarning: {
        backgroundColor: '#fffbeb',
        borderLeftColor: '#fbbf24'
    },
    logEntryError: {
        backgroundColor: '#fef2f2',
        borderLeftColor: '#f87171'
    },
    logEntryInfo: {
        backgroundColor: '#f9fafb',
        borderLeftColor: '#9ca3af'
    },
    logContent: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start'
    },
    logMessage: {
        fontSize: '0.875rem',
        flex: 1,
        margin: 0
    },
    logTimestamp: {
        fontSize: '0.75rem',
        color: '#6b7280',
        marginLeft: '8px',
        whiteSpace: 'nowrap'
    },
    conceptsSection: {
        marginTop: '32px',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        padding: '24px'
    },
    conceptsHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '24px'
    },
    conceptsIcon: {
        width: '24px',
        height: '24px',
        color: '#eab308'
    },
    conceptsTitle: {
        fontSize: '1.25rem',
        fontWeight: 'bold',
        color: '#111827',
        margin: 0
    },
    conceptsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '16px'
    },
    conceptCard: {
        padding: '16px',
        borderRadius: '8px'
    },
    conceptCardBlue: {
        backgroundColor: '#eff6ff'
    },
    conceptCardGreen: {
        backgroundColor: '#f0fdf4'
    },
    conceptCardPurple: {
        backgroundColor: '#faf5ff'
    },
    conceptCardOrange: {
        backgroundColor: '#fff7ed'
    },
    conceptCardHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '8px'
    },
    conceptCardIcon: {
        width: '20px',
        height: '20px'
    },
    conceptCardIconBlue: {
        color: '#2563eb'
    },
    conceptCardIconGreen: {
        color: '#16a34a'
    },
    conceptCardIconPurple: {
        color: '#9333ea'
    },
    conceptCardIconOrange: {
        color: '#ea580c'
    },
    conceptCardTitle: {
        fontWeight: '600',
        margin: 0,
        fontSize: '1rem'
    },
    conceptCardTitleBlue: {
        color: '#1e40af'
    },
    conceptCardTitleGreen: {
        color: '#166534'
    },
    conceptCardTitlePurple: {
        color: '#7c2d12'
    },
    conceptCardTitleOrange: {
        color: '#ea580c'
    },
    conceptCardDesc: {
        fontSize: '0.875rem',
        lineHeight: '1.4',
        margin: 0
    },
    conceptCardDescBlue: {
        color: '#2563eb'
    },
    conceptCardDescGreen: {
        color: '#16a34a'
    },
    conceptCardDescPurple: {
        color: '#9333ea'
    },
    conceptCardDescOrange: {
        color: '#ea580c'
    }
};

export default AsyncProgrammingDemo;