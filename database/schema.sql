-- ExpenseGuard database schema
-- Creates the Expenses table and the stored procedures the API uses.
-- Safe to run more than once.

USE ExpenseGuard;
GO

IF OBJECT_ID('dbo.Expenses', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.Expenses (
        Id           INT IDENTITY(1,1) CONSTRAINT PK_Expenses PRIMARY KEY,
        Description  NVARCHAR(100)  NOT NULL,
        Category     NVARCHAR(50)   NOT NULL,
        Amount       DECIMAL(19,4)  NOT NULL CONSTRAINT CK_Expenses_Amount CHECK (Amount > 0),
        ExpenseDate  DATE           NOT NULL,
        CreatedAt    DATETIME2      NOT NULL CONSTRAINT DF_Expenses_CreatedAt DEFAULT SYSUTCDATETIME()
    );
END
GO

CREATE OR ALTER PROCEDURE dbo.usp_GetExpenses
AS
BEGIN
    SET NOCOUNT ON;
    SELECT Id, Description, Category, Amount, ExpenseDate AS [Date]
    FROM dbo.Expenses
    ORDER BY ExpenseDate DESC, Id DESC;
END
GO

CREATE OR ALTER PROCEDURE dbo.usp_AddExpense
    @Description NVARCHAR(100),
    @Category    NVARCHAR(50),
    @Amount      DECIMAL(19,4),
    @ExpenseDate DATE
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO dbo.Expenses (Description, Category, Amount, ExpenseDate)
    OUTPUT inserted.Id, inserted.Description, inserted.Category,
           inserted.Amount, inserted.ExpenseDate AS [Date]
    VALUES (@Description, @Category, @Amount, @ExpenseDate);
END
GO