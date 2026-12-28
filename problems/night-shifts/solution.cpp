#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;

    long long rest = 0, one = 0, two = 0;
    while (n--) {
        long long tip;
        cin >> tip;
        tie(rest, one, two) = make_tuple(max({rest, one, two}), rest + tip, one + tip);
    }

    cout << max({rest, one, two}) << '\n';
}
