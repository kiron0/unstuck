#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, one, other;
    cin >> n >> one >> other;
    vector<int> digit(n + 1), next(n + 1);
    for (int i = 1; i <= n; i++) cin >> digit[i] >> next[i];
    const char *gap = "";
    for (int value = 0; one || other || value; value /= 10) {
        value += digit[one] + digit[other];
        cout << gap << value % 10;
        gap = " ";
        one = next[one];
        other = next[other];
    }
    cout << '\n';
}
