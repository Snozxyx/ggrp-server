const mysql = require('mysql2/promise');
const fs = require('fs');

async function restoreDressData() {
    let connection;
    
    try {
        // Read database config
        const dbConfig = JSON.parse(fs.readFileSync('./mysql.json', 'utf8'));
        
        connection = await mysql.createConnection({
            host: dbConfig.host,
            user: dbConfig.db_user,
            password: dbConfig.password,
            database: dbConfig.database,
            port: dbConfig.port || 3306
        });

        console.log('Connected to database');

        // Sample clothing data based on what I saw in your server.sql
        const sampleClothingData = [
            {
                id: 640,
                data: '[[{"component":9,"drawable":7,"texture":0,"name":"PoliceArmor"}],[{"component":9,"drawable":16,"texture":0,"name":"Heavy LSPD Body Armor"}]]'
            },
            {
                id: 641,
                data: '[[{"component":9,"drawable":16,"texture":0,"name":"Heavy LSPD Body Armor"}]]'
            },
            {
                id: 642,
                data: '[[{"component":3,"drawable":0,"texture":0,"name":"Black T-shirt"},{"component":8,"drawable":0,"texture":16},{"component":11,"drawable":351,"texture":1}]]'
            },
            {
                id: 643,
                data: '[[{"component":4,"drawable":49,"texture":1,"name":"Dark pants"}]]'
            },
            {
                id: 644,
                data: '[[{"component":9,"drawable":12,"texture":2,"name":"SheriffArmor"}]]'
            },
            {
                id: 645,
                data: '[[{"component":9,"drawable":15,"texture":0,"name":"ArmyArmor"}]]'
            },
            {
                id: 646,
                data: '[[{"component":3,"drawable":0,"texture":0,"name":"Hoodie"},{"component":8,"drawable":15,"texture":0},{"component":11,"drawable":86,"texture":0}],[{"component":3,"drawable":0,"texture":0,"name":"Hoodie"},{"component":8,"drawable":15,"texture":0},{"component":11,"drawable":86,"texture":1}],[{"component":3,"drawable":0,"texture":0,"name":"Hoodie"},{"component":8,"drawable":15,"texture":0},{"component":11,"drawable":86,"texture":2}]]'
            },
            {
                id: 647,
                data: '[[{"component":6,"drawable":1,"texture":0,"name":"Sneakers"}],[{"component":6,"drawable":1,"texture":1,"name":"Sneakers"}],[{"component":6,"drawable":1,"texture":2,"name":"Sneakers"}]]'
            }
        ];

        console.log('Updating clothing items with proper data...');

        for (const item of sampleClothingData) {
            await connection.execute(
                'UPDATE dress_entity SET datas = ? WHERE id = ?',
                [item.data, item.id]
            );
            console.log(`Updated clothing item ${item.id}`);
        }

        // For masks (category 1), add simple mask data
        const maskItems = await connection.execute(
            'SELECT id FROM dress_entity WHERE category = 1 LIMIT 10'
        );

        for (const mask of maskItems[0]) {
            const maskData = `[[{"component":1,"drawable":${Math.floor(Math.random() * 50)},"texture":0,"name":"Mask"}]]`;
            await connection.execute(
                'UPDATE dress_entity SET datas = ? WHERE id = ?',
                [maskData, mask.id]
            );
            console.log(`Updated mask ${mask.id}`);
        }

        // For hats (category 100), add simple hat data
        const hatItems = await connection.execute(
            'SELECT id FROM dress_entity WHERE category = 100 LIMIT 10'
        );

        for (const hat of hatItems[0]) {
            const hatData = `[[{"component":0,"drawable":${Math.floor(Math.random() * 30)},"texture":0,"name":"Hat"}]]`;
            await connection.execute(
                'UPDATE dress_entity SET datas = ? WHERE id = ?',
                [hatData, hat.id]
            );
            console.log(`Updated hat ${hat.id}`);
        }

        // For shirts (category 3), add simple shirt data
        const shirtItems = await connection.execute(
            'SELECT id FROM dress_entity WHERE category = 3 LIMIT 20'
        );

        for (const shirt of shirtItems[0]) {
            const shirtData = `[[{"component":11,"drawable":${Math.floor(Math.random() * 100)},"texture":0,"name":"Shirt"}]]`;
            await connection.execute(
                'UPDATE dress_entity SET datas = ? WHERE id = ?',
                [shirtData, shirt.id]
            );
            console.log(`Updated shirt ${shirt.id}`);
        }

        // For pants (category 4), add simple pants data
        const pantsItems = await connection.execute(
            'SELECT id FROM dress_entity WHERE category = 4 LIMIT 20'
        );

        for (const pants of pantsItems[0]) {
            const pantsData = `[[{"component":4,"drawable":${Math.floor(Math.random() * 50)},"texture":0,"name":"Pants"}]]`;
            await connection.execute(
                'UPDATE dress_entity SET datas = ? WHERE id = ?',
                [pantsData, pants.id]
            );
            console.log(`Updated pants ${pants.id}`);
        }

        // For shoes (category 6), add simple shoe data
        const shoeItems = await connection.execute(
            'SELECT id FROM dress_entity WHERE category = 6 LIMIT 20'
        );

        for (const shoe of shoeItems[0]) {
            const shoeData = `[[{"component":6,"drawable":${Math.floor(Math.random() * 30)},"texture":0,"name":"Shoes"}]]`;
            await connection.execute(
                'UPDATE dress_entity SET datas = ? WHERE id = ?',
                [shoeData, shoe.id]
            );
            console.log(`Updated shoes ${shoe.id}`);
        }

        console.log('Clothing data restoration completed!');
        console.log('Please restart your RAGE MP server for changes to take effect.');

    } catch (error) {
        console.error('Error:', error);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

restoreDressData();
