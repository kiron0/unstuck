#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> saturday(n), place(n + 1);
    for (int &runner : saturday) cin >> runner;
    for (int i = 1; i <= n; i++) {
        int runner;
        cin >> runner;
        place[runner] = i;
    }

    auto smaller = [&](const vector<int> &row) {
        vector<int> tree(n + 1), result;
        for (int value : row) {
            int sum = 0;
            for (int i = value; i > 0; i -= i & -i) sum += tree[i];
            result.push_back(sum);
            for (int i = value; i <= n; i += i & -i) tree[i]++;
        }
        return result;
    };

    vector<int> row, back;
    for (int runner : saturday) row.push_back(place[runner]);
    for (int i = n - 1; i >= 0; i--) back.push_back(n + 1 - row[i]);
    vector<int> before = smaller(row), behind = smaller(back);
    long long groups = 0;
    for (int i = 0; i < n; i++) groups += static_cast<long long>(before[i]) * behind[n - 1 - i];
    cout << groups << '\n';
}
