#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    string people, plates;
    cin >> n >> people >> plates;

    array<int, 256> waiting{};
    for (unsigned char wish : people) waiting[wish]++;
    for (unsigned char plate : plates) {
        if (waiting[plate] == 0) break;
        waiting[plate]--;
        n--;
    }
    cout << n << '\n';
}
