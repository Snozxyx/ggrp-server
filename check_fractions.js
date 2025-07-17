const mysql = require('mysql2/promise');
const fs = require('fs');

async function checkFractionsTable() {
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

        // Check if fractions_entity table exists
        const [tables] = await connection.execute(
            "SHOW TABLES LIKE 'fractions_entity'"
        );

        if (tables.length === 0) {
            console.log('❌ fractions_entity table does not exist');
            console.log('Creating fractions_entity table...');
            
            // Create the table
            await connection.execute(`
                CREATE TABLE IF NOT EXISTS fractions_entity (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    fractionId INT NOT NULL,
                    name VARCHAR(255) NOT NULL,
                    desc VARCHAR(500) NOT NULL DEFAULT '',
                    icon VARCHAR(255) NOT NULL DEFAULT '',
                    gos BOOLEAN NOT NULL DEFAULT FALSE,
                    police BOOLEAN NOT NULL DEFAULT FALSE,
                    government BOOLEAN NOT NULL DEFAULT FALSE,
                    mafia BOOLEAN NOT NULL DEFAULT FALSE,
                    gang BOOLEAN NOT NULL DEFAULT FALSE,
                    color VARCHAR(7) NOT NULL DEFAULT '#fc0317',
                    blipgangcolor INT NOT NULL DEFAULT 0,
                    codes TEXT,
                    spawn TEXT,
                    armour_male TEXT,
                    armour_female TEXT,
                    armour_male_small TEXT,
                    armour_female_small TEXT,
                    armorName VARCHAR(255),
                    ranks TEXT
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            `);
            
            console.log('✅ fractions_entity table created');
            
            // Insert some basic fractions
            await connection.execute(`
                INSERT INTO fractions_entity (fractionId, name, desc, gos, police, ranks) VALUES
                (1, 'Los Santos Police Department', 'Police Department', TRUE, TRUE, '[{"name":"Officer","salary":1000},{"name":"Sergeant","salary":1500}]'),
                (2, 'FBI', 'Federal Bureau of Investigation', TRUE, TRUE, '[{"name":"Agent","salary":2000},{"name":"Senior Agent","salary":2500}]'),
                (3, 'Grove Street', 'Gang', FALSE, FALSE, '[{"name":"Member","salary":500},{"name":"Leader","salary":1000}]')
            `);
            
            console.log('✅ Basic fractions inserted');
            
        } else {
            console.log('✅ fractions_entity table exists');
            
            // Check data
            const [rows] = await connection.execute('SELECT COUNT(*) as count FROM fractions_entity');
            console.log(`📊 Found ${rows[0].count} fractions in database`);
            
            if (rows[0].count === 0) {
                console.log('Adding basic fractions...');
                await connection.execute(`
                    INSERT INTO fractions_entity (fractionId, name, desc, gos, police, ranks) VALUES
                    (1, 'Los Santos Police Department', 'Police Department', TRUE, TRUE, '[{"name":"Officer","salary":1000},{"name":"Sergeant","salary":1500}]'),
                    (2, 'FBI', 'Federal Bureau of Investigation', TRUE, TRUE, '[{"name":"Agent","salary":2000},{"name":"Senior Agent","salary":2500}]'),
                    (3, 'Grove Street', 'Gang', FALSE, FALSE, '[{"name":"Member","salary":500},{"name":"Leader","salary":1000}]')
                `);
                console.log('✅ Basic fractions added');
            }
        }

        console.log('✅ Fractions setup completed');

    } catch (error) {
        console.error('❌ Error:', error);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

checkFractionsTable();
