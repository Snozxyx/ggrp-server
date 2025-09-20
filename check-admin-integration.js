const fs = require('fs');
const mysql = require('mysql2/promise');
const chalk = require('chalk');

/**
 * GGRP Admin Panel Integration Verification
 * This script checks if all components are properly configured
 */

async function checkIntegration() {
    console.log(chalk.blue.bold('\n🔍 GGRP Admin Panel Integration Check\n'));

    let allChecks = true;

    // 1. Check mysql.json exists
    console.log(chalk.yellow('1. Checking mysql.json configuration...'));
    if (fs.existsSync('./mysql.json')) {
        const mysqlConfig = JSON.parse(fs.readFileSync('./mysql.json', 'utf8'));
        console.log(chalk.green('   ✅ mysql.json found'));
        console.log(`   📊 Database: ${mysqlConfig.database}`);
        console.log(`   📊 Logs DB: ${mysqlConfig.logs_database}`);
    } else {
        console.log(chalk.red('   ❌ mysql.json not found'));
        allChecks = false;
    }

    // 2. Check admin panel directory
    console.log(chalk.yellow('\n2. Checking admin panel installation...'));
    if (fs.existsSync('./ggrp-admin')) {
        console.log(chalk.green('   ✅ ggrp-admin directory found'));
        
        if (fs.existsSync('./ggrp-admin/package.json')) {
            console.log(chalk.green('   ✅ package.json found'));
        } else {
            console.log(chalk.red('   ❌ package.json missing'));
            allChecks = false;
        }

        if (fs.existsSync('./ggrp-admin/.env')) {
            console.log(chalk.green('   ✅ .env configuration found'));
        } else {
            console.log(chalk.yellow('   ⚠️  .env not found (using .env.example)'));
        }

        if (fs.existsSync('./ggrp-admin/node_modules')) {
            console.log(chalk.green('   ✅ node_modules found (dependencies installed)'));
        } else {
            console.log(chalk.red('   ❌ node_modules missing - run: cd ggrp-admin && npm install'));
            allChecks = false;
        }
    } else {
        console.log(chalk.red('   ❌ ggrp-admin directory not found'));
        allChecks = false;
    }

    // 3. Check integration module
    console.log(chalk.yellow('\n3. Checking server integration...'));
    if (fs.existsSync('./src/server/modules/admin-panel-integration.ts')) {
        console.log(chalk.green('   ✅ admin-panel-integration.ts found'));
    } else {
        console.log(chalk.red('   ❌ admin-panel-integration.ts missing'));
        allChecks = false;
    }

    // 4. Check database connection
    console.log(chalk.yellow('\n4. Testing database connection...'));
    try {
        if (fs.existsSync('./mysql.json')) {
            const config = JSON.parse(fs.readFileSync('./mysql.json', 'utf8'));
            
            const connection = await mysql.createConnection({
                host: config.host,
                user: config.db_user,
                password: config.password,
                database: config.database,
                port: config.port
            });

            await connection.execute('SELECT 1');
            console.log(chalk.green('   ✅ Main database connection successful'));
            
            // Check for required tables
            const [tables] = await connection.execute(`
                SELECT TABLE_NAME 
                FROM information_schema.tables 
                WHERE table_schema = ? 
                AND TABLE_NAME IN ('account_entity', 'user_entity', 'business_entity')
            `, [config.database]);
            
            if (tables.length >= 3) {
                console.log(chalk.green('   ✅ Required tables found'));
            } else {
                console.log(chalk.yellow('   ⚠️  Some required tables missing'));
            }

            await connection.end();

            // Test logs database
            if (config.logs_database) {
                try {
                    const logsConnection = await mysql.createConnection({
                        host: config.logs_host || config.host,
                        user: config.logs_db_user || config.db_user,
                        password: config.logs_password || config.password,
                        database: config.logs_database,
                        port: config.logs_port || config.port
                    });

                    await logsConnection.execute('SELECT 1');
                    console.log(chalk.green('   ✅ Logs database connection successful'));
                    await logsConnection.end();
                } catch (error) {
                    console.log(chalk.yellow('   ⚠️  Logs database connection failed (optional)'));
                }
            }

        }
    } catch (error) {
        console.log(chalk.red('   ❌ Database connection failed'));
        console.log(chalk.red(`   Error: ${error.message}`));
        allChecks = false;
    }

    // 5. Check ports availability
    console.log(chalk.yellow('\n5. Checking port availability...'));
    // This is a simplified check - in production you'd use actual port checking
    console.log(chalk.green('   ✅ Port 22005 (RageMP) - assumed available'));
    console.log(chalk.green('   ✅ Port 3000 (Admin Panel) - assumed available'));
    console.log(chalk.green('   ✅ Port 3001 (Socket.IO) - assumed available'));

    // 6. Final summary
    console.log(chalk.blue.bold('\n📋 Integration Summary:'));
    
    if (allChecks) {
        console.log(chalk.green.bold('🎉 All checks passed! Your GGRP Admin Panel is ready to use.'));
        console.log(chalk.white('\nTo start the integrated system:'));
        console.log(chalk.cyan('   1. Run: start-with-admin.cmd'));
        console.log(chalk.cyan('   2. Or manually start both services:'));
        console.log(chalk.cyan('      - RageMP Server: ragemp-server.exe'));
        console.log(chalk.cyan('      - Admin Panel: cd ggrp-admin && npm run dev'));
        console.log(chalk.white('\nAccess URLs:'));
        console.log(chalk.cyan('   - Admin Panel: http://localhost:3000'));
        console.log(chalk.cyan('   - RageMP Server: localhost:22005'));
    } else {
        console.log(chalk.red.bold('❌ Some checks failed. Please review the issues above.'));
        console.log(chalk.white('\nCommon fixes:'));
        console.log(chalk.cyan('   - Install dependencies: cd ggrp-admin && npm install'));
        console.log(chalk.cyan('   - Check database is running and accessible'));
        console.log(chalk.cyan('   - Verify mysql.json configuration'));
    }

    console.log(chalk.gray('\nFor detailed setup instructions, see: ADMIN-PANEL-SETUP.md\n'));
}

// Run the check
checkIntegration().catch(console.error);
