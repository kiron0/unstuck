#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long mod = 1000000007;
    int n;
    string row;
    cin >> n >> row;
    vector<long long> open = {0};
    for (int i = 0; i < n; i++) {
        if (row[i] == '(') {
            open.push_back(0);
            continue;
        }
        long long value = row[i - 1] == '(' ? 1 : 2 * open.back();
        open.pop_back();
        open.back() = (open.back() + value) % mod;
    }
    cout << open[0] << '\n';
}
