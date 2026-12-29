#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
using Table = vector<vector<long long>>;

Table multiply(const Table& one, const Table& other) {
    Table result(one.size(), vector<long long>(other[0].size()));
    for (size_t i = 0; i < one.size(); i++) {
        for (size_t k = 0; k < other.size(); k++) {
            for (size_t j = 0; j < other[0].size(); j++) {
                result[i][j] = (result[i][j] + one[i][k] * other[k][j]) % MOD;
            }
        }
    }
    return result;
}

int main() {
    string word;
    long long n;
    cin >> word >> n;
    int m = word.size();

    Table step(m + 1, vector<long long>(m + 1));
    vector<int> fallback(m + 1);
    vector<array<int, 26>> next(m + 1);
    for (int state = 0; state < m; state++) {
        if (state > 1) fallback[state] = next[fallback[state - 1]][word[state - 1] - 'a'];
        for (int letter = 0; letter < 26; letter++) {
            if (word[state] - 'a' == letter) next[state][letter] = state + 1;
            else next[state][letter] = state ? next[fallback[state]][letter] : 0;
            step[state][next[state][letter]]++;
        }
    }
    step[m][m] = 26;

    Table row(1, vector<long long>(m + 1));
    row[0][0] = 1;
    for (; n; n /= 2) {
        if (n % 2) row = multiply(row, step);
        step = multiply(step, step);
    }
    cout << row[0][m] << '\n';
}
