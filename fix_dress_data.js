const mysql = require('mysql2/promise');
const fs = require('fs');

async function fixDressData() {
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

        // Find entries with empty or invalid JSON data
        const [rows] = await connection.execute(
            'SELECT id, name, datas FROM dress_entity WHERE datas = "" OR datas IS NULL OR datas = "null"'
        );

        console.log(`Found ${rows.length} dress entries with invalid data`);

        if (rows.length > 0) {
            // Update them with empty array
            const updateQuery = 'UPDATE dress_entity SET datas = "[]" WHERE id = ?';
            
            for (const row of rows) {
                await connection.execute(updateQuery, [row.id]);
                console.log(`Fixed dress entry ${row.id}: ${row.name}`);
            }
        }

        // Check for other JSON parsing issues
        const [allRows] = await connection.execute('SELECT id, name, datas FROM dress_entity');
        let fixedCount = 0;
        
        for (const row of allRows) {
            try {
                JSON.parse(row.datas);
            } catch (e) {
                console.log(`Found invalid JSON in dress ${row.id}: ${row.name}`);
                await connection.execute('UPDATE dress_entity SET datas = "[]" WHERE id = ?', [row.id]);
                fixedCount++;
            }
        }

        console.log(`Total fixed entries: ${fixedCount}`);
        console.log('Database cleanup completed');

    } catch (error) {
        console.error('Error:', error);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

fixDressData();
