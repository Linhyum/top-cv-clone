module.exports = {
    theme: {
        extend: {
            backgroundImage: {
                // lớp gradient chính
                'banner-main': 'linear-gradient(180deg,#002b33 0%, #006f46 100%)',

                // lớp mờ góc trái
                'banner-left': 'linear-gradient(135deg,rgba(0,128,96,0.25) 0%, rgba(0,128,96,0) 70%)',

                // lớp mờ góc phải
                'banner-right': 'linear-gradient(225deg,rgba(0,128,96,0.25) 0%, rgba(0,128,96,0) 70%)',
            },
        },
    },
};
